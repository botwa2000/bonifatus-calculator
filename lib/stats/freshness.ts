/**
 * "Last data" on every /admin/stats panel: the newest day each source has, whatever period is
 * selected. A panel that stops changing then says whether its source stopped (old date) or
 * whether nothing new happened (recent date, same numbers).
 */
import { q, type Tables } from '@/lib/stats/sql'

export const SOURCE_LABELS = {
  usage: 'usage tracking',
  app: 'app events',
  records: 'accounts, grades and settlements',
  grades: 'grades',
  feedback: 'feedback',
  messages: 'contact form and app feedback',
  ratings: 'store ratings',
  reviews: 'written store reviews',
  downloads: 'store sales reports',
  vitals: 'Android vitals',
  edge: 'Cloudflare',
  gscPages: 'Search Console pages',
  gscTerms: 'Search Console terms',
  gscWork: 'Search Console terms, list rebuilt nightly',
  season: 'Search Console pages; sign-ups, trial saves and accounts are live',
  imports: 'nightly import',
} as const
export type Source = keyof typeof SOURCE_LABELS

export interface Freshness {
  label: string
  /** Newest day with data (YYYY-MM-DD, UTC), null when the source never delivered any. */
  last: string | null
}

export async function freshness(t: Tables): Promise<Record<Source, Freshness>> {
  const day = (col: string) => `(MAX(${col}) AT TIME ZONE 'UTC')::date::text`
  const [r] = await q<Record<Source, string | null>>(
    `WITH store AS (
       SELECT MAX(day) FILTER (WHERE metric LIKE 'rating%')::text AS ratings,
              MAX(day) FILTER (WHERE metric = 'downloads')::text AS downloads,
              MAX(day) FILTER (WHERE metric LIKE 'crash\\_%' OR metric LIKE 'anr\\_%' OR metric = 'vitals_users')::text AS vitals,
              MAX(day) FILTER (WHERE metric LIKE 'cf\\_%')::text AS edge
         FROM store_daily
     ), grades AS (
       SELECT MAX(created_at) AS ts FROM (
         SELECT created_at FROM ${t.quick_grades} UNION ALL SELECT created_at FROM ${t.term_grades}) g
     )
     SELECT (SELECT ${day('ts')} FROM (SELECT MAX(ts) AS ts FROM ${t.usage_events}
                UNION ALL SELECT MAX(ts) FROM ${t.action_log}) u) AS usage,
            (SELECT ${day('ts')} FROM ${t.usage_events} WHERE platform IN ('ios', 'android', 'app')) AS app,
            (SELECT ${day('ts')} FROM (SELECT ts FROM grades
                UNION ALL SELECT MAX(created_at) FROM ${t.user_profiles}
                UNION ALL SELECT MAX(created_at) FROM ${t.settlements}) x) AS records,
            (SELECT ${day('ts')} FROM grades) AS grades,
            (SELECT ${day('ts')} FROM ${t.feedback}) AS feedback,
            (SELECT ${day('created_at')} FROM team_messages) AS messages,
            store.ratings, store.downloads, store.vitals, store.edge,
            (SELECT ${day('created_at')} FROM store_reviews) AS reviews,
            (SELECT MAX(day)::text FROM gsc_pages) AS "gscPages",
            (SELECT MAX(day)::text FROM gsc_queries) AS "gscTerms",
            (SELECT ${day('ran_at')} FROM store_import_status) AS imports
       FROM store`
  )
  const last = { ...r, gscWork: r.gscTerms, season: r.gscPages } as Record<Source, string | null>
  return Object.fromEntries(
    (Object.keys(SOURCE_LABELS) as Source[]).map((s) => [
      s,
      { label: SOURCE_LABELS[s], last: last[s] ?? null },
    ])
  ) as Record<Source, Freshness>
}
