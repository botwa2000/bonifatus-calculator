/**
 * Search terms on /admin/stats (migration 0030): what people searched on Google before
 * they saw one of our pages, and the SEO work list built from it every night.
 *
 * Data: Search Console, dimensions date × query × page × country, web and image search,
 * imported by lib/stats/store-import.ts (`search_terms`). Google leaves out rare
 * ("anonymized") queries, so these totals are always below the per-page numbers.
 *
 * Work list (last 28 days of data, one row per term and kind):
 *   almost    "Almost there": position 4–20 with ≥ 20 impressions → strengthen that page
 *   noclick   "Ranks but no clicks": position ≤ 5, CTR < 2 % (≥ 20 impressions) → rewrite title/snippet
 *   competing "Wrong or competing page": 2+ of our pages rank for the term → decide on one
 *   missing   "Missing page": only a hub or a loosely related page ranks → new page, or the
 *             existing page that fits better (`suggest`) needs links and strengthening
 */
import { PUBLIC_PAGES, pageLocales } from '@/lib/seo/routes'
import { LAND_PAGES } from '@/content/ratgeber/laender'
import { PRODUCTION_URL } from '@/lib/site'
import { pool } from '@/lib/db/client'
import { int, q } from '@/lib/stats/sql'

export const SEARCH_TYPES = ['web', 'image'] as const
export type SearchType = (typeof SEARCH_TYPES)[number]
export type WorkKind = 'almost' | 'noclick' | 'competing' | 'missing'

export const WORKLIST_DAYS = 28
const MIN_IMPRESSIONS = 20 // almost, noclick, competing (term total)
const MIN_PAGE_IMPRESSIONS = 5 // a page counts as "ranking" for competing
const MIN_MISSING_IMPRESSIONS = 10
const BRAND = /^bonifat/

export interface TermPage {
  page: string // absolute URL as Google reports it
  clicks: number
  impressions: number
  position: number // impression-weighted average
}

export interface WorkItem {
  kind: WorkKind
  query: string
  page: string | null
  pages: TermPage[]
  suggest: string | null // missing: an existing page that fits the term better
  clicks: number
  impressions: number
  position: number | null
}

// ── Matching a term to a page ────────────────────────────────────────────────

const STOP = new Set(
  `der die das den dem des ein eine einer und oder in im am an auf fuer mit von zu zum zur bei
   wann wie was wo wer gibt gibts es man bekommt bekommen kommt kommen ist sind wird werden
   the a an of for to in on and or how what when is are my your 2025 2026 2027 2028`.split(/\s+/)
)

/** Lower case, umlauts spelled out, split into words; stop words and numbers dropped. */
export function tokens(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2 && !STOP.has(t) && !/^\d+$/.test(t))
}

/** Abbreviations people search for (NRW, BW, RLP, …) → the words of the Land's slug. */
const LAND_ALIASES: Record<string, string[]> = Object.fromEntries(
  LAND_PAGES.flatMap((l) => [
    [l.abbr.toLowerCase(), l.slug.split('-')],
    [l.slug.replace(/-/g, ''), l.slug.split('-')],
  ])
)

function queryTokens(query: string): string[] {
  return [...new Set(tokens(query).flatMap((t) => LAND_ALIASES[t] ?? [t]))]
}

const pathOf = (url: string) => url.replace(/^https?:\/\/[^/]+/, '').replace(/\/+$/, '') || '/'

/** The page path without its locale: /de/ratgeber/x → /ratgeber/x. */
function barePath(url: string): string {
  return pathOf(url).replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/'
}

/** Home, a locale root, or a section index (Ratgeber, tools, blog). */
export function isHub(url: string): boolean {
  const p = barePath(url)
  return p === '/' || /^\/(ratgeber|tools|blog|compare)$/.test(p)
}

/**
 * Light German/English stemming, both sides alike: Zeugnis/Zeugnisse/Zeugnissen → zeugnis
 * (the -nis family first, or the bare -s would turn zeugnis into zeugni), Ferien → feri.
 */
function stem(w: string): string {
  if (w.length <= 5) return w
  const nis = /nis(?:s(?:e[ns]?)?)?$/.exec(w)
  if (nis) return w.slice(0, nis.index) + 'nis'
  return w.replace(/(se|en|er|e|n|s)$/, '')
}

function wordMatch(a: string, b: string): boolean {
  const x = stem(a)
  const y = stem(b)
  if (x === y) return true
  // German compounds carry their head at the end: halbjahreszeugnis is a kind of zeugnis,
  // zeugnisgeld is not.
  return (x.length >= 5 && y.endsWith(x)) || (y.length >= 5 && x.endsWith(y))
}

/**
 * How well a page fits a term: the number of the term's words found in the page's URL,
 * minus a little for page words the term doesn't use (so /…-sachsen beats
 * /…-sachsen-anhalt for "zeugnis sachsen").
 */
export function fit(query: string, url: string): number {
  const qt = queryTokens(query)
  const pt = tokens(barePath(url).replace(/\//g, ' '))
  const hits = qt.filter((t) => pt.some((u) => wordMatch(t, u))).length
  if (!hits) return 0
  const extra = pt.filter((u) => !qt.some((t) => wordMatch(t, u))).length
  return hits - extra * 0.1
}

/** Every indexable page as an absolute URL (each locale it exists in). */
function allPageUrls(): string[] {
  return PUBLIC_PAGES.flatMap((p) =>
    pageLocales(p).map((l) => `${PRODUCTION_URL}/${l}${p.path === '/' ? '' : p.path}`)
  )
}

const localeOf = (url: string) => /^\/([a-z]{2})(?=\/|$)/.exec(pathOf(url))?.[1] ?? null

/** The existing page that fits the term best, in the language the term ranks in. */
export function bestExistingPage(query: string, rankingUrl: string, urls = allPageUrls()) {
  const locale = localeOf(rankingUrl)
  let best: { url: string; score: number } | null = null
  for (const url of urls) {
    if (locale && localeOf(url) !== locale) continue
    if (isHub(url)) continue
    const score = fit(query, url)
    if (score > 0 && (!best || score > best.score)) best = { url, score }
  }
  return best
}

// ── The work list ─────────────────────────────────────────────────────────────

const round1 = (n: number) => Math.round(n * 10) / 10

/**
 * Classify the terms of one search type. `rows` are per (query, page) over the window;
 * `urls` lists our pages (for "missing"). Ordered by impressions: the biggest first.
 */
export function buildWorklist(
  rows: Array<{ query: string } & TermPage>,
  urls = allPageUrls()
): WorkItem[] {
  const byQuery = new Map<string, TermPage[]>()
  for (const r of rows) {
    const list = byQuery.get(r.query) ?? []
    list.push({ page: r.page, clicks: r.clicks, impressions: r.impressions, position: r.position })
    byQuery.set(r.query, list)
  }
  const items: WorkItem[] = []
  for (const [query, pages] of byQuery) {
    pages.sort((a, b) => b.impressions - a.impressions || a.position - b.position)
    const top = pages[0]
    const total = pages.reduce((s, p) => s + p.impressions, 0)
    const clicks = pages.reduce((s, p) => s + p.clicks, 0)
    const position = round1(pages.reduce((s, p) => s + p.position * p.impressions, 0) / total)
    const item = (kind: WorkKind, extra: Partial<WorkItem> = {}): WorkItem => ({
      kind,
      query,
      page: top.page,
      pages: [],
      suggest: null,
      clicks: top.clicks,
      impressions: top.impressions,
      position: round1(top.position),
      ...extra,
    })

    if (top.impressions >= MIN_IMPRESSIONS && top.position >= 4 && top.position <= 20)
      items.push(item('almost'))
    if (
      top.impressions >= MIN_IMPRESSIONS &&
      top.position <= 5 &&
      top.clicks / top.impressions < 0.02
    )
      items.push(item('noclick'))

    const ranking = pages.filter((p) => p.impressions >= MIN_PAGE_IMPRESSIONS)
    if (ranking.length >= 2 && total >= MIN_IMPRESSIONS)
      items.push(
        item('competing', { pages: ranking.map(roundPage), clicks, impressions: total, position })
      )

    // Brand searches land on the home page by design.
    if (total >= MIN_MISSING_IMPRESSIONS && !tokens(query).some((t) => BRAND.test(t))) {
      const bestRanking = Math.max(...pages.map((p) => (isHub(p.page) ? 0 : fit(query, p.page))))
      const better = bestExistingPage(query, top.page, urls)
      const ranksOnTarget = better && pages.some((p) => pathOf(p.page) === pathOf(better.url))
      if (bestRanking === 0 || (better && better.score > bestRanking && !ranksOnTarget))
        items.push(
          item('missing', {
            pages: pages.map(roundPage),
            suggest: better && better.score > bestRanking ? better.url : null,
            clicks,
            impressions: total,
            position,
          })
        )
    }
  }
  const order: Record<WorkKind, number> = { almost: 0, noclick: 1, competing: 2, missing: 3 }
  return items.sort(
    (a, b) =>
      b.impressions - a.impressions ||
      order[a.kind] - order[b.kind] ||
      a.query.localeCompare(b.query)
  )
}

const roundPage = (p: TermPage): TermPage => ({ ...p, position: round1(p.position) })

/** Rebuild gsc_worklist from the last WORKLIST_DAYS days of imported data. */
export async function rebuildWorklist(): Promise<number> {
  const items: Array<WorkItem & { searchType: SearchType }> = []
  for (const searchType of SEARCH_TYPES) {
    const rows = await q<{
      query: string
      page: string
      clicks: string
      impressions: string
      position: string
    }>(
      `SELECT query, page, SUM(clicks) AS clicks, SUM(impressions) AS impressions,
              SUM(position_sum) / NULLIF(SUM(impressions), 0) AS position
         FROM gsc_queries
        WHERE search_type = $1
          AND day > (SELECT MAX(day) FROM gsc_queries WHERE search_type = $1) - $2::int
        GROUP BY query, page`,
      [searchType, WORKLIST_DAYS]
    )
    items.push(
      ...buildWorklist(
        rows
          .map((r) => ({
            query: r.query,
            page: r.page,
            clicks: int(r.clicks),
            impressions: int(r.impressions),
            position: Number(r.position),
          }))
          .filter((r) => r.impressions > 0)
      ).map((i) => ({ ...i, searchType }))
    )
  }
  items.sort((a, b) => b.impressions - a.impressions)
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    await client.query('DELETE FROM gsc_worklist')
    let rank = 0
    for (const i of items) {
      await client.query(
        `INSERT INTO gsc_worklist
           (rank, search_type, kind, query, page, pages, suggest, clicks, impressions, position)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          ++rank,
          i.searchType,
          i.kind,
          i.query,
          i.page,
          i.pages.length ? JSON.stringify(i.pages) : null,
          i.suggest,
          i.clicks,
          i.impressions,
          i.position,
        ]
      )
    }
    await client.query('COMMIT')
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {})
    throw err
  } finally {
    client.release()
  }
  return items.length
}

// ── Dashboard query ──────────────────────────────────────────────────────────

const TOP_TERMS = { web: 50, image: 20 } as const

/** Top search terms in the dashboard window (with the previous period) and the work list. */
export async function searchTerms(w: { from: Date; to: Date; prevFrom: Date; prevTo: Date }) {
  const day = (d: Date) => d.toISOString().slice(0, 10)
  const out: Record<SearchType, unknown> = { web: null, image: null }
  for (const searchType of SEARCH_TYPES) {
    const [terms, prev, pages, totals] = await Promise.all([
      q(
        `SELECT query, SUM(clicks) AS clicks, SUM(impressions) AS impressions,
                SUM(position_sum) / NULLIF(SUM(impressions), 0) AS position
           FROM gsc_queries WHERE search_type = $1 AND day >= $2::date AND day < $3::date
          GROUP BY query ORDER BY SUM(impressions) DESC, SUM(clicks) DESC LIMIT $4`,
        [searchType, day(w.from), day(w.to), TOP_TERMS[searchType]]
      ),
      q(
        `SELECT query, SUM(impressions) AS impressions, SUM(clicks) AS clicks
           FROM gsc_queries WHERE search_type = $1 AND day >= $2::date AND day < $3::date
          GROUP BY query`,
        [searchType, day(w.prevFrom), day(w.prevTo)]
      ),
      q(
        `SELECT DISTINCT ON (query) query, page
           FROM (SELECT query, page, SUM(impressions) AS impressions
                   FROM gsc_queries WHERE search_type = $1 AND day >= $2::date AND day < $3::date
                  GROUP BY query, page) t
          ORDER BY query, impressions DESC`,
        [searchType, day(w.from), day(w.to)]
      ),
      q(
        `SELECT COUNT(DISTINCT query) AS terms, SUM(clicks) AS clicks, SUM(impressions) AS impressions,
                MAX(day)::text AS last_day
           FROM gsc_queries WHERE search_type = $1 AND day >= $2::date AND day < $3::date`,
        [searchType, day(w.from), day(w.to)]
      ),
    ])
    const prevBy = new Map(prev.map((r) => [String(r.query), r]))
    const pageBy = new Map(pages.map((r) => [String(r.query), String(r.page)]))
    const t = totals[0] ?? {}
    out[searchType] = {
      terms: int(t.terms),
      clicks: int(t.clicks),
      impressions: int(t.impressions),
      lastDay: (t.last_day as string) ?? null,
      rows: terms.map((r) => {
        const p = prevBy.get(String(r.query))
        const url = pageBy.get(String(r.query)) ?? null
        return {
          query: String(r.query),
          clicks: int(r.clicks),
          impressions: int(r.impressions),
          position: r.position == null ? null : round1(Number(r.position)),
          prevImpressions: p ? int(p.impressions) : 0,
          prevClicks: p ? int(p.clicks) : 0,
          url,
          page: url ? pathOf(url) : null,
        }
      }),
    }
  }
  const [work, status] = await Promise.all([
    q(
      `SELECT rank, built_at, search_type, kind, query, page, pages, suggest, clicks, impressions, position
         FROM gsc_worklist ORDER BY rank LIMIT 100`
    ),
    q(`SELECT ok, detail, ran_at FROM store_import_status WHERE source = 'search_terms'`),
  ])
  return {
    status: status[0]
      ? { ok: !!status[0].ok, detail: String(status[0].detail ?? ''), ranAt: status[0].ran_at }
      : null,
    web: out.web,
    image: out.image,
    worklist: {
      builtAt: work[0]?.built_at ? new Date(work[0].built_at as string).toISOString() : null,
      days: WORKLIST_DAYS,
      rows: work.map((r) => ({
        rank: int(r.rank),
        searchType: String(r.search_type),
        kind: String(r.kind) as WorkKind,
        query: String(r.query),
        url: (r.page as string) ?? null,
        page: r.page ? pathOf(String(r.page)) : null,
        pages: ((r.pages as TermPage[] | null) ?? []).map((p) => ({ ...p, path: pathOf(p.page) })),
        suggest: (r.suggest as string) ?? null,
        suggestPath: r.suggest ? pathOf(String(r.suggest)) : null,
        clicks: int(r.clicks),
        impressions: int(r.impressions),
        position: r.position == null ? null : Number(r.position),
      })),
    },
  }
}
