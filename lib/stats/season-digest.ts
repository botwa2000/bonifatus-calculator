/**
 * Monday mail with the season scorecard (lib/stats/season.ts) to info@bonifatus.com. It goes
 * out from 06:00 UTC, after the nightly Search Console import, on every Monday of the season;
 * the last one is the Monday after the season ends. Production only. Totals only, no personal
 * data and no tracking.
 */
import { pool } from '@/lib/db/client'
import { sendEmail } from '@/lib/email/service'
import { IS_INDEXABLE_DEPLOYMENT, SITE_URL } from '@/lib/site'
import {
  SEASON_END,
  SEASON_METRICS,
  SEASON_START,
  mondayOf,
  seasonScorecard,
  type SeasonNumbers,
  type SeasonScorecard,
} from '@/lib/stats/season'

const DIGEST_TO = 'info@bonifatus.com'
const SEND_HOUR_UTC = 6
/** The SMTP server can time out after accepting a mail, so failures are retried only twice. */
const MAX_ATTEMPTS = 3
const LOCK_ID = 5_270_219
const DAY = 86_400_000

/** The Monday whose digest is due now, or null. Catches up later that Monday, not on Tuesday. */
export function dueDigest(now: Date): string | null {
  const monday = mondayOf(now)
  if (now.getUTCDay() !== 1 || now.getUTCHours() < SEND_HOUR_UTC) return null
  const reported = new Date(Date.parse(monday) - 7 * DAY).toISOString().slice(0, 10)
  return reported >= SEASON_START && reported <= SEASON_END ? monday : null
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const num = (n: number) => n.toLocaleString('en')
const change = (now: number, before: number | undefined) =>
  before === undefined
    ? '–'
    : now === before
      ? '±0'
      : `${now > before ? '+' : '−'}${num(Math.abs(now - before))}`
const shortDay = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })

export function digestMail(s: SeasonScorecard, monday: string) {
  const at = (daysBack: number) =>
    new Date(Date.parse(monday) - daysBack * DAY).toISOString().slice(0, 10)
  const week = s.weeks.find((w) => w.week === at(7))
  if (!week) throw new Error(`no scorecard for the week before ${monday}`)
  const before: SeasonNumbers | undefined = s.weeks.find((w) => w.week === at(14))
  const range = `${shortDay(week.week)} – ${shortDay(at(1))}`
  const subject = `Season scorecard ${range}: ${num(week.impressions)} impressions, ${num(week.clicks)} clicks, ${num(week.accounts)} new accounts`

  const rows = SEASON_METRICS.map(([k, label]) => [
    label,
    num(week[k]),
    change(week[k], before?.[k]),
    num(s.total[k]),
  ])
  const history = s.weeks
    .filter((w) => w.week < monday)
    .map((w) => [
      shortDay(w.week),
      ...[w.impressions, w.clicks, w.reminders, w.trialSaves, w.accounts].map(num),
    ])
  const pages = s.pages.map((p) => [
    p.name,
    num(p.recent),
    p.position == null ? '–' : p.position.toFixed(1),
    num(p.impressions),
    num(p.clicks),
  ])
  const notes = [
    `Search Console data up to ${s.gscLastDay ?? '–'}. Google reports late and corrects the last 2–3 days, so last week's search numbers can still rise.`,
    'Real users only: the team, store reviewers and test accounts are left out.',
  ]
  const link = `${SITE_URL}/admin/stats`

  const tables: [string, string[], string[][]][] = [
    ['Last week', ['', range, 'vs week before', 'Season'], rows],
    [
      'Week by week',
      ['Week from', 'Impr.', 'Clicks', 'Reminders', 'Trial saves', 'Accounts'],
      history,
    ],
    [
      'Land pages on Google',
      ['Page', 'Impr. 7 days', 'Position', 'Impr. season', 'Clicks season'],
      pages,
    ],
  ]
  const text = [
    ...tables.map(([title, head, body]) =>
      [title, ...[head, ...body].map((r) => r.join(' | '))].join('\n')
    ),
    notes.join('\n'),
    link,
  ].join('\n\n')

  const cell = (tag: 'th' | 'td', v: string, i: number) =>
    `<${tag} style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:${i ? 'right' : 'left'};white-space:nowrap;">${esc(v)}</${tag}>`
  const htmlTable = (head: string[], body: string[][]) =>
    `<table style="border-collapse:collapse;font-size:14px;color:#334155;"><tr>${head.map((v, i) => cell('th', v, i)).join('')}</tr>${body
      .map((r) => `<tr>${r.map((v, i) => cell('td', v, i)).join('')}</tr>`)
      .join('')}</table>`
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0f172a;">
${tables.map(([title, head, body]) => `<h2 style="font-size:17px;margin:24px 0 8px;">${esc(title)}</h2>${htmlTable(head, body)}`).join('\n')}
${notes.map((n) => `<p style="font-size:13px;color:#64748b;margin:12px 0 0;">${esc(n)}</p>`).join('\n')}
<p style="margin:20px 0 0;"><a href="${link}" style="color:#4f46e5;">Open the dashboard</a></p>
</body></html>`
  return { subject, text, html }
}

/** Sends the digest if one is due and was not sent yet. Safe to run as often as wanted. */
export async function runSeasonDigest(now = new Date()): Promise<'sent' | 'failed' | 'nothing'> {
  const monday = dueDigest(now)
  if (!monday) return 'nothing'
  const key = `season_digest:${monday}`
  const client = await pool.connect()
  try {
    // One sender at a time, also across two server processes during a deploy.
    const lock = await client.query('SELECT pg_try_advisory_lock($1) AS got', [LOCK_ID])
    if (!lock.rows[0].got) return 'nothing'
    try {
      const { rows } = await client.query('SELECT value FROM stats_config WHERE key = $1', [key])
      const state = rows[0]?.value ?? '0'
      if (state === 'sent' || Number(state) >= MAX_ATTEMPTS) return 'nothing'
      const mail = digestMail(await seasonScorecard(now), monday)
      const sent = await sendEmail({ to: DIGEST_TO, ...mail })
      await client.query(
        `INSERT INTO stats_config (key, value) VALUES ($1, $2)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
        [key, sent ? 'sent' : String(Number(state) + 1)]
      )
      return sent ? 'sent' : 'failed'
    } finally {
      await client.query('SELECT pg_advisory_unlock($1)', [LOCK_ID])
    }
  } finally {
    client.release()
  }
}

/** Every 10 minutes from server start (instrumentation.ts). */
export function startSeasonDigest() {
  if (!IS_INDEXABLE_DEPLOYMENT) return
  const run = () =>
    runSeasonDigest()
      .then((r) => r !== 'nothing' && console.log(`[season-digest] ${r}`))
      .catch((e) => console.error('[season-digest]', (e as Error).message))
  setTimeout(run, 90_000).unref()
  setInterval(run, 10 * 60_000).unref()
}
