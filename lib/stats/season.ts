/**
 * Zeugnis season 2027 on one page: search visibility of the 16 Land pages, Zeugnis-Erinnerung
 * sign-ups, grades saved in the app without an account, and new accounts, per week. Shown on
 * /admin/stats and mailed every Monday (lib/stats/season-digest.ts). Counts only, no people.
 */
import { LAND_PAGES } from '@/content/ratgeber/laender'
import { PRODUCTION_URL } from '@/lib/site'
import { autoClassify } from '@/lib/stats/classify'
import { int, q, tablesFor, uid } from '@/lib/stats/sql'

/** Monday of the week the Land pages went live; the season is read at CP5 (2027-02-20). */
export const SEASON_START = '2026-11-23'
export const SEASON_END = '2027-02-21'

export const SEASON_METRICS = [
  ['impressions', 'Google impressions, Land pages'],
  ['clicks', 'Google clicks, Land pages'],
  ['reminders', 'Reminder sign-ups (confirmed)'],
  ['trialSaves', 'Grades saved without account'],
  ['trialDevices', 'Devices that saved without account'],
  ['accounts', 'New accounts'],
] as const
export type SeasonMetric = (typeof SEASON_METRICS)[number][0]
export type SeasonNumbers = Record<SeasonMetric, number>

export interface SeasonWeek extends SeasonNumbers {
  /** Monday, YYYY-MM-DD (UTC weeks, like the rest of the dashboard). */
  week: string
}

const DAY = 86_400_000
const iso = (d: Date) => d.toISOString().slice(0, 10)

/** Monday of the week `d` falls in. */
export function mondayOf(d: Date): string {
  const day = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
  return iso(new Date(day - ((d.getUTCDay() + 6) % 7) * DAY))
}

/** Every Monday from the season's first week to the current one (or the last one). */
export function seasonWeeks(now: Date): string[] {
  const last = mondayOf(now) < SEASON_END ? mondayOf(now) : mondayOf(new Date(SEASON_END))
  const weeks: string[] = []
  for (let t = Date.parse(SEASON_START); iso(new Date(t)) <= last; t += 7 * DAY)
    weeks.push(iso(new Date(t)))
  return weeks
}

const landUrls = () => LAND_PAGES.map((p) => `${PRODUCTION_URL}/de${p.path}`)

export async function seasonScorecard(now = new Date()) {
  await autoClassify().catch((e) => console.error('[season] classify:', (e as Error).message))
  const t = tablesFor('real')
  const from = SEASON_START
  const to = iso(new Date(Date.parse(SEASON_END) + DAY)) // exclusive
  const week = (col: string) => `date_trunc('week', ${col} AT TIME ZONE 'UTC')::date::text`
  const [gsc, reminders, trial, accounts, pages, gscDay, trialTotal] = await Promise.all([
    q(
      `SELECT date_trunc('week', day::timestamp)::date::text AS week,
              SUM(impressions) AS impressions, SUM(clicks) AS clicks
         FROM gsc_pages WHERE page = ANY($1) AND day >= $2::date AND day < $3::date GROUP BY 1`,
      [landUrls(), from, to]
    ),
    q(
      `SELECT ${week('ts')} AS week, COUNT(*) AS reminders FROM ${t.action_log}
        WHERE action = 'reminder_confirm' AND reason = 'confirmed' AND outcome = 'ok'
          AND ts >= $1::date AND ts < $2::date GROUP BY 1`,
      [from, to]
    ),
    q(
      `SELECT ${week('e.ts')} AS week, COUNT(*) AS "trialSaves",
              COUNT(DISTINCT ${uid('e')}) AS "trialDevices"
         FROM ${t.usage_events} e
        WHERE e.event = 'trial_save' AND e.ts >= $1::date AND e.ts < $2::date GROUP BY 1`,
      [from, to]
    ),
    q(
      `SELECT ${week('created_at')} AS week, COUNT(*) AS accounts FROM ${t.user_profiles}
        WHERE role <> 'admin' AND created_at >= $1::date AND created_at < $2::date GROUP BY 1`,
      [from, to]
    ),
    q(
      `SELECT page, SUM(impressions) AS impressions, SUM(clicks) AS clicks,
              COALESCE(SUM(impressions) FILTER (WHERE recent), 0) AS recent,
              SUM(position_sum) FILTER (WHERE recent)
                / NULLIF(SUM(impressions) FILTER (WHERE recent), 0) AS position
         FROM (SELECT *, day > (SELECT MAX(day) FROM gsc_pages) - 7 AS recent
                 FROM gsc_pages WHERE page = ANY($1) AND day >= $2::date AND day < $3::date) g
        GROUP BY page`,
      [landUrls(), from, to]
    ),
    q(`SELECT MAX(day)::text AS last FROM gsc_pages`),
    // A device that saves in two weeks counts once for the season.
    q(
      `SELECT COUNT(DISTINCT ${uid('e')}) AS n FROM ${t.usage_events} e
        WHERE e.event = 'trial_save' AND e.ts >= $1::date AND e.ts < $2::date`,
      [from, to]
    ),
  ])

  const weeks: SeasonWeek[] = seasonWeeks(now).map((w) => {
    const row = Object.assign(
      {},
      ...[gsc, reminders, trial, accounts].map((rows) => rows.find((r) => r.week === w))
    )
    const numbers = Object.fromEntries(
      SEASON_METRICS.map(([k]) => [k, int(row[k])])
    ) as SeasonNumbers
    return { week: w, ...numbers }
  })
  const total = Object.fromEntries(
    SEASON_METRICS.map(([k]) => [k, weeks.reduce((n, w) => n + w[k], 0)])
  ) as SeasonNumbers
  total.trialDevices = int(trialTotal[0]?.n)

  const perPage = new Map(pages.map((r) => [String(r.page), r]))
  return {
    from: SEASON_START,
    to: SEASON_END,
    metrics: SEASON_METRICS.map(([key, label]) => ({ key, label })),
    gscLastDay: (gscDay[0]?.last as string) ?? null,
    weeks,
    total,
    pages: LAND_PAGES.map((p) => {
      const url = `${PRODUCTION_URL}/de${p.path}`
      const r = perPage.get(url)
      return {
        name: p.name,
        url,
        impressions: int(r?.impressions),
        clicks: int(r?.clicks),
        recent: int(r?.recent),
        position: r?.position == null ? null : Math.round(Number(r.position) * 10) / 10,
      }
    }).sort((a, b) => b.impressions - a.impressions || a.name.localeCompare(b.name)),
  }
}

export type SeasonScorecard = Awaited<ReturnType<typeof seasonScorecard>>
