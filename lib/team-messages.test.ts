import { beforeEach, describe, expect, it, vi } from 'vitest'

interface Row {
  id: string
  kind: string
  name: string | null
  reply_to: string | null
  subject: string | null
  rating: number | null
  body: string
  meta: string | null
  attempts: number
  due: number
  sent: boolean
  error: string | null
}

const h = vi.hoisted(() => ({
  rows: [] as unknown[],
  now: 0,
  events: [] as string[],
  insertFails: false,
  send: vi.fn(),
}))
const rows = h.rows as Row[]

vi.mock('@/lib/email/service', () => ({ sendEmailOrThrow: h.send }))
vi.mock('@/lib/auth/session', () => ({ requireAuthApi: vi.fn(async () => null) }))
vi.mock('@/lib/auth/turnstile', () => ({ getClientIp: () => '192.0.2.1' }))
vi.mock('@/lib/stats/admin-auth', () => ({ takeToken: vi.fn(async () => true) }))
vi.mock('@/lib/stats/usage', () => ({
  cleanShort: (v: unknown) => v,
  recordFeedback: vi.fn(async () => {}),
  requestContext: vi.fn(async () => ({ platform: 'web', lang: 'de', country: 'DE' })),
}))
vi.mock('@/lib/db/client', () => ({
  pool: {
    query: vi.fn(async (sql: string, p: unknown[] = []) => {
      const all = h.rows as Row[]
      if (sql.startsWith('INSERT INTO team_messages')) {
        if (h.insertFails) throw new Error('db down')
        h.events.push('stored')
        all.push({
          id: `m${all.length + 1}`,
          kind: p[0] as string,
          name: p[1] as string | null,
          reply_to: p[2] as string | null,
          subject: p[3] as string | null,
          rating: p[4] as number | null,
          body: p[5] as string,
          meta: p[6] as string | null,
          attempts: 0,
          due: h.now,
          sent: false,
          error: null,
        })
        return { rows: [] }
      }
      if (sql.includes('FOR UPDATE SKIP LOCKED')) {
        const row = all.find((r) => !r.sent && r.due <= h.now)
        if (!row) return { rows: [] }
        row.attempts++
        row.due = h.now + (p[0] as number)
        return { rows: [{ ...row }] }
      }
      const row = all.find((r) => r.id === p[0])!
      if (sql.includes('SET sent_at')) row.sent = true
      else {
        row.error = p[1] as string
        row.due = h.now + (p[2] as number)
      }
      return { rows: [] }
    }),
  },
}))

import { POST as contact } from '@/app/api/contact/route'
import { POST as feedback } from '@/app/api/feedback/route'
import { recordFeedback } from '@/lib/stats/usage'
import { RETRY_DELAYS_SEC, deliverTeamMessages } from '@/lib/team-messages'

const post = (body: unknown) =>
  new Request('http://localhost/api', { method: 'POST', body: JSON.stringify(body) })
const message = {
  name: 'Anna <b>',
  email: 'anna@example.com',
  subject: 'Question',
  message: 'Hello',
}

describe('messages to the team', () => {
  beforeEach(() => {
    rows.length = 0
    h.now = 0
    h.events.length = 0
    h.insertFails = false
    h.send.mockReset().mockImplementation(async () => void h.events.push('mailed'))
  })

  it('stores a contact message before mailing it', async () => {
    expect((await contact(post(message))).status).toBe(200)
    await vi.waitFor(() => expect(rows[0].sent).toBe(true))
    expect(h.events).toEqual(['stored', 'mailed'])
    const mail = h.send.mock.calls[0][0]
    expect(mail).toMatchObject({ to: 'contact@bonifatus.com', replyTo: 'anna@example.com' })
    expect(mail.html).toContain('Anna &lt;b&gt;')
  })

  it('answers success and keeps the message when the mail server is down', async () => {
    h.send.mockRejectedValue(new Error('550 refused'))
    expect((await contact(post(message))).status).toBe(200)
    await vi.waitFor(() => expect(rows[0].error).toBe('550 refused'))
    expect(rows[0]).toMatchObject({ sent: false, attempts: 1, body: 'Hello' })
  })

  it('reports an error when the message could not be stored', async () => {
    h.insertFails = true
    expect((await contact(post(message))).status).toBe(500)
    expect(h.send).not.toHaveBeenCalled()
  })

  it('rejects incomplete or malformed input', async () => {
    for (const bad of [{ ...message, message: ' ' }, { ...message, name: { a: 1 } }, null]) {
      expect((await contact(post(bad))).status).toBe(400)
    }
    expect(rows).toHaveLength(0)
  })

  it('stores app feedback with its rating and mails it', async () => {
    expect((await feedback(post({ kind: 'app', rating: 4, comment: 'Nice' }))).status).toBe(200)
    await vi.waitFor(() => expect(rows[0].sent).toBe(true))
    expect(h.send.mock.calls[0][0].subject).toBe('[Bonifatus feedback] 4/5: Nice')
  })

  it('confirms stored app feedback even when the statistics write fails', async () => {
    vi.mocked(recordFeedback).mockRejectedValueOnce(new Error('stats down'))
    expect((await feedback(post({ kind: 'app', rating: 2, comment: 'Hm' }))).status).toBe(200)
    expect(rows).toHaveLength(1)
  })

  it('does not mail one-tap result ratings', async () => {
    const res = await feedback(post({ kind: 'result', rating: 5, action: 'report_scan' }))
    expect(res.status).toBe(200)
    expect(rows).toHaveLength(0)
  })

  it('never stops retrying, with growing pauses and one Message-ID', async () => {
    h.send.mockRejectedValue(new Error('timeout'))
    await contact(post(message))
    await vi.waitFor(() => expect(rows[0].error).toBe('timeout'))
    const pauses = [rows[0].due]
    for (let i = 0; i < 6; i++) {
      h.now = rows[0].due - 1
      expect(await deliverTeamMessages()).toEqual({ sent: 0, failed: 0 })
      h.now = rows[0].due
      const at = h.now
      await deliverTeamMessages()
      pauses.push(rows[0].due - at)
    }
    const last = RETRY_DELAYS_SEC.at(-1)
    expect(pauses).toEqual([...RETRY_DELAYS_SEC, last, last])

    h.now = rows[0].due
    h.send.mockReset().mockResolvedValue(undefined)
    expect(await deliverTeamMessages()).toEqual({ sent: 1, failed: 0 })
    expect(h.send.mock.calls[0][0].messageId).toBe('<team-message-m1@bonifatus.com>')
    expect(await deliverTeamMessages()).toEqual({ sent: 0, failed: 0 })
  })
})
