import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { query } = vi.hoisted(() => ({ query: vi.fn() }))
vi.mock('@/lib/db/client', () => ({ pool: { query } }))

import { importPlayRatingReports, importPlayStorePerformance } from '@/lib/stats/store-import'

const P = 'com.bonifatus.app'
const REVIEW_HEAD =
  'App Version Name,Reviewer Language,Review Submit Millis Since Epoch,Star Rating,Review Title,Review Text,Developer Reply Text,Review Link'
const LINK =
  'http://play.google.com/console/developers/1/app/2/user-feedback/review-details?reviewId=gp%3AAOq-1&corpus=PUBLIC_REVIEWS'
const FILES: Record<string, string> = {
  [`stats/ratings/ratings_${P}_202608_overview.csv`]:
    'Date,Daily Average Rating,Total Average Rating\n2026-08-03,4.00,4.00\n2026-08-04,NA,4.00',
  [`stats/ratings/ratings_${P}_202608_country.csv`]: 'must not be read',
  [`stats/ratings/ratings_${P}_202612_overview.csv`]:
    'Date,Daily Average Rating,Total Average Rating\n2026-12-02,5.00,4.50',
  [`reviews/reviews_${P}_202608.csv`]: `${REVIEW_HEAD}\n1.0,de,1785751200000,4,Gut,"Super, toll",,${LINK}\n1.0,de,1785837600000,3,,,,`,
  [`stats/store_performance/store_performance_${P}_202612_traffic_source.csv`]:
    'Date,Traffic source,UTM source,UTM campaign,Store listing acquisitions,Store listing visitors\n2026-12-07,Other,Other,Other,2,3\n2026-12-07,Google Play search,print,qr,1,2',
}

describe('Play ratings and reviews reports', () => {
  let files: Record<string, string>
  let listStatus: number
  let metrics: Record<string, number>
  let reviews: Record<string, unknown[]>

  beforeEach(() => {
    files = FILES
    listStatus = 200
    metrics = {}
    reviews = {}
    query.mockImplementation(async (sql: string, p: unknown[]) => {
      if (/INSERT INTO store_daily/.test(sql)) metrics[`${p[0]}|${p[2]}`] = p[3] as number
      if (/INSERT INTO store_reviews/.test(sql)) reviews[p[1] as string] = p
      return { rows: [] }
    })
    vi.stubGlobal('fetch', async (url: string) => {
      const u = new URL(url)
      if (u.pathname.endsWith('/o')) {
        const items = Object.keys(files)
          .filter((n) => n.startsWith(u.searchParams.get('prefix') || ''))
          .map((name) => ({ name }))
        return new Response(JSON.stringify({ items }), { status: listStatus })
      }
      return new Response(files[decodeURIComponent(u.pathname.split('/o/')[1])])
    })
  })
  afterEach(() => vi.unstubAllGlobals())

  it('reads every month and keys a review by the API id', async () => {
    const r = await importPlayRatingReports('t', 'b')
    expect(r).toEqual({ notes: [], info: 'ratings: 2 months, reviews: 1 months' })
    expect(metrics['2026-08-03|rating_avg_total']).toBe(4)
    expect(metrics['2026-08-04|rating_avg_day']).toBeUndefined()
    expect(metrics['2026-12-02|rating_avg_total']).toBe(4.5)
    expect(Object.keys(reviews)).toEqual(['gp:AOq-1', 'bulk:1785837600000:3'])
  })

  it('records "no report yet" without an error, and never when access fails', async () => {
    const key = `${new Date().toISOString().slice(0, 10)}|report_files:ratings`
    files = {}
    expect(await importPlayRatingReports('t', 'b')).toEqual({
      notes: [],
      info: 'ratings: no Play report yet, reviews: no Play report yet',
    })
    expect(metrics[key]).toBe(0)
    delete metrics[key]
    listStatus = 403
    const denied = await importPlayRatingReports('t', 'b')
    expect(denied.info).toBe('')
    expect(denied.notes).toHaveLength(2)
    expect(metrics[key]).toBeUndefined()
  })

  it('reads acquisitions from the store performance report', async () => {
    await importPlayStorePerformance('t', 'b')
    expect(metrics['2026-12-07|src:Other']).toBe(2)
    expect(metrics['2026-12-07|cmp:print/qr']).toBe(1)
    expect(metrics['2026-12-07|listing_visitors']).toBe(5)
  })
})
