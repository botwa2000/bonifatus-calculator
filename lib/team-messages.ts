/**
 * Messages to the team: the contact form and in-app feedback. A message is stored in
 * team_messages (migration 0032) before anything else happens and mailed to CONTACT_EMAIL
 * afterwards, with retries until the mail server takes it. /admin/stats lists what is unsent.
 */
import { pool } from '@/lib/db/client'
import { sendEmailOrThrow, type EmailOptions } from '@/lib/email/service'
import { CONTACT_EMAIL } from '@/lib/site'

/** Pauses after a failed attempt; the last one repeats until the mail is out. */
export const RETRY_DELAYS_SEC = [10, 60, 300, 3600, 6 * 3600]
/** While a mail is being sent no other process takes it; longer than every SMTP timeout. */
const CLAIM_SEC = 300
const POLL_MS = 10_000

export interface TeamMessage {
  kind: 'contact' | 'feedback'
  body: string
  name?: string | null
  replyTo?: string | null
  subject?: string | null
  rating?: number | null
  meta?: string | null
  userId?: string | null
  installId?: string | null
}

interface StoredMessage {
  id: string
  kind: TeamMessage['kind']
  name: string | null
  reply_to: string | null
  subject: string | null
  rating: number | null
  body: string
  meta: string | null
  attempts: number
}

/** Stores the message. Once this resolves it cannot get lost, whatever the mail server does. */
export async function storeTeamMessage(m: TeamMessage): Promise<void> {
  await pool.query(
    `INSERT INTO team_messages (kind, name, reply_to, subject, rating, body, meta, user_id, install_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      m.kind,
      m.name ?? null,
      m.replyTo ?? null,
      m.subject ?? null,
      m.rating ?? null,
      m.body,
      m.meta ?? null,
      m.userId ?? null,
      m.installId ?? null,
    ]
  )
}

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!
  )

export function teamMail(m: StoredMessage): EmailOptions {
  const base = {
    to: CONTACT_EMAIL,
    // The same id on every attempt: a retry after a timeout is recognisable as the same mail.
    messageId: `<team-message-${m.id}@bonifatus.com>`,
  }
  if (m.kind === 'feedback') {
    const rating = m.rating ?? 0
    const text = m.body || '(no comment)'
    return {
      ...base,
      subject: `[Bonifatus feedback] ${rating}/5${m.body ? `: ${m.body.slice(0, 60)}` : ''}`,
      text: `${'★'.repeat(rating)}${'☆'.repeat(5 - rating)} · ${m.meta ?? ''}\n\n${text}`,
      html: `<div style="font-family:sans-serif;max-width:600px">
  <p style="font-size:20px;color:#f5a623;margin:0">${'★'.repeat(rating)}<span style="color:#ccc">${'★'.repeat(5 - rating)}</span></p>
  <p style="color:#666">${esc(m.meta ?? '')}</p>
  <p style="white-space:pre-wrap;background:#f9f9f9;padding:12px;border-radius:8px">${esc(text)}</p>
</div>`,
    }
  }
  const name = m.name ?? ''
  const email = m.reply_to ?? ''
  const subject = m.subject ?? ''
  const row = (label: string, value: string) =>
    `<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold;width:100px">${label}</td><td style="padding:8px;border-bottom:1px solid #eee">${value}</td></tr>`
  return {
    ...base,
    subject: `[Bonifatus Contact] ${subject}`,
    replyTo: email,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${m.body}`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto">
  <h2 style="color:#333">New Contact Form Submission</h2>
  <table style="width:100%;border-collapse:collapse">${row('Name', esc(name))}${row('Email', `<a href="mailto:${esc(email)}">${esc(email)}</a>`)}${row('Subject', esc(subject))}</table>
  <p style="white-space:pre-wrap;margin:16px 0 0;padding:16px;background:#f9f9f9;border-radius:8px">${esc(m.body)}</p>
  <p style="color:#888;font-size:12px;margin-top:16px">Sent via Bonifatus contact form</p>
</div>`,
  }
}

/**
 * Sends every message that is due. Each row is claimed first (and the claim expires), so two
 * server processes never send the same one and a crash in between only delays it.
 */
export async function deliverTeamMessages(): Promise<{ sent: number; failed: number }> {
  const result = { sent: 0, failed: 0 }
  for (;;) {
    const { rows } = await pool.query<StoredMessage>(
      `UPDATE team_messages
          SET attempts = attempts + 1, next_attempt_at = NOW() + make_interval(secs => $1)
        WHERE id = (SELECT id FROM team_messages
                     WHERE sent_at IS NULL AND next_attempt_at <= NOW()
                     ORDER BY next_attempt_at LIMIT 1 FOR UPDATE SKIP LOCKED)
        RETURNING id, kind, name, reply_to, subject, rating, body, meta, attempts`,
      [CLAIM_SEC]
    )
    const m = rows[0]
    if (!m) return result
    let error: string | null = null
    try {
      await sendEmailOrThrow(teamMail(m))
    } catch (e) {
      error = (e as Error).message || 'unknown error'
    }
    if (error === null) {
      await pool.query(
        'UPDATE team_messages SET sent_at = NOW(), last_error = NULL WHERE id = $1',
        [m.id]
      )
      result.sent++
    } else {
      const delay = RETRY_DELAYS_SEC[Math.min(m.attempts, RETRY_DELAYS_SEC.length) - 1]
      await pool.query(
        `UPDATE team_messages SET last_error = $2, next_attempt_at = NOW() + make_interval(secs => $3)
          WHERE id = $1`,
        [m.id, error.slice(0, 500), delay]
      )
      result.failed++
      console.error(`[team-messages] ${m.id} attempt ${m.attempts} failed, retry in ${delay}s`)
    }
  }
}

let running = false
/** Fire-and-forget delivery, at most one at a time per process. */
export function kickTeamMessages(): void {
  if (running) return
  running = true
  deliverTeamMessages()
    .then((r) => r.sent && console.log(`[team-messages] ${r.sent} sent`))
    .catch((e) => console.error('[team-messages]', (e as Error).message))
    .finally(() => {
      running = false
    })
}

/** Looks for due messages every 10 seconds from server start (instrumentation.ts). */
export function startTeamMessages() {
  kickTeamMessages()
  setInterval(kickTeamMessages, POLL_MS).unref()
}

/** For /admin/stats: the unsent messages, oldest first, and how many went out recently. */
export async function teamMessageStatus() {
  const [unsent, counts] = await Promise.all([
    pool.query<{
      created_at: Date
      kind: string
      name: string | null
      reply_to: string | null
      subject: string | null
      rating: number | null
      body: string
      attempts: number
      next_attempt_at: Date
      last_error: string | null
    }>(
      `SELECT created_at, kind, name, reply_to, subject, rating, body, attempts, next_attempt_at, last_error
         FROM team_messages WHERE sent_at IS NULL ORDER BY created_at LIMIT 100`
    ),
    pool.query<{ unsent: number; sent: number }>(
      `SELECT COUNT(*) FILTER (WHERE sent_at IS NULL)::int AS unsent,
              COUNT(*) FILTER (WHERE sent_at IS NOT NULL)::int AS sent FROM team_messages`
    ),
  ])
  return { ...counts.rows[0], messages: unsent.rows }
}
