import { describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn() } }))

import { SEASON_METRICS, mondayOf, seasonWeeks, type SeasonScorecard } from '@/lib/stats/season'
import { digestMail, dueDigest } from '@/lib/stats/season-digest'

const at = (s: string) => new Date(`${s}Z`)
const numbers = (n: number) => ({
  impressions: n * 100,
  clicks: n * 2,
  reminders: n,
  trialSaves: n * 3,
  trialDevices: n,
  accounts: n,
})

describe('season weeks', () => {
  it('start on Monday, also on a Sunday and across New Year', () => {
    expect(mondayOf(at('2026-12-21T00:00:00'))).toBe('2026-12-21')
    expect(mondayOf(at('2026-12-20T23:59:59'))).toBe('2026-12-14')
    expect(mondayOf(at('2027-01-01T12:00:00'))).toBe('2026-12-28')
  })

  it('run from the Land pages going live to CP5 and stop there', () => {
    expect(seasonWeeks(at('2026-12-19T12:00:00'))).toEqual([
      '2026-11-23',
      '2026-11-30',
      '2026-12-07',
      '2026-12-14',
    ])
    expect(seasonWeeks(at('2027-06-01T12:00:00')).at(-1)).toBe('2027-02-15')
  })
})

describe('Monday digest', () => {
  it('is due on season Mondays from 06:00 UTC only', () => {
    expect(dueDigest(at('2026-12-21T05:59:00'))).toBeNull()
    expect(dueDigest(at('2026-12-21T06:00:00'))).toBe('2026-12-21')
    expect(dueDigest(at('2026-12-21T22:00:00'))).toBe('2026-12-21')
    expect(dueDigest(at('2026-12-22T08:00:00'))).toBeNull()
    expect(dueDigest(at('2027-02-22T08:00:00'))).toBe('2027-02-22')
    expect(dueDigest(at('2027-03-01T08:00:00'))).toBeNull()
  })

  const card: SeasonScorecard = {
    from: '2026-11-23',
    to: '2027-02-21',
    metrics: SEASON_METRICS.map(([key, label]) => ({ key, label })),
    gscLastDay: '2026-12-20',
    weeks: [
      { week: '2026-12-07', ...numbers(5) },
      { week: '2026-12-14', ...numbers(3) },
      { week: '2026-12-21', ...numbers(9) },
    ],
    total: numbers(17),
    pages: [
      { name: 'Bayern', url: 'https://x', impressions: 1200, clicks: 4, recent: 7, position: 8.25 },
    ],
  }

  it('reports the finished week against the one before, not the running week', () => {
    const { subject, text, html } = digestMail(card, '2026-12-21')
    expect(subject).toBe(
      'Season scorecard 14 Dec – 20 Dec: 300 impressions, 6 clicks, 3 new accounts'
    )
    expect(text).toContain('Google impressions, Land pages | 300 | −200 | 1,700')
    expect(text).toContain('Search Console data up to 2026-12-20')
    expect(text).not.toContain('21 Dec')
    expect(html).toContain('Bayern')
  })
})
