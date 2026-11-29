import { describe, expect, it } from 'vitest'
import { bestExistingPage, buildWorklist, fit, isHub, tokens } from '@/lib/stats/search-terms'

const U = 'https://bonifatus.com'
const OVERVIEW = `${U}/de/ratgeber/halbjahreszeugnis-bedeutung`
const NRW = `${U}/de/ratgeber/halbjahreszeugnis-nordrhein-westfalen`
const SACHSEN = `${U}/de/ratgeber/halbjahreszeugnis-sachsen`
const SACHSEN_ANHALT = `${U}/de/ratgeber/halbjahreszeugnis-sachsen-anhalt`
const ZEUGNISGELD = `${U}/de/ratgeber/zeugnisgeld`
const URLS = [`${U}/de`, `${U}/de/ratgeber`, OVERVIEW, NRW, SACHSEN, SACHSEN_ANHALT, ZEUGNISGELD]

const row = (query: string, page: string, impressions: number, position: number, clicks = 0) => ({
  query,
  page,
  impressions,
  position,
  clicks,
})

describe('matching a term to a page', () => {
  it('normalises umlauts and drops stop words and years', () => {
    expect(tokens('Wann gibt es Halbjahreszeugnisse in Thüringen 2027?')).toEqual([
      'halbjahreszeugnisse',
      'thueringen',
    ])
  })
  it('knows hubs', () => {
    expect(isHub(`${U}/de`)).toBe(true)
    expect(isHub(`${U}/de/ratgeber`)).toBe(true)
    expect(isHub(OVERVIEW)).toBe(false)
  })
  it('expands Land abbreviations and matches plurals', () => {
    expect(fit('halbjahreszeugnisse nrw 2027', NRW)).toBeGreaterThan(
      fit('halbjahreszeugnisse nrw 2027', OVERVIEW)
    )
  })
  it('matches the plural -nisse to the singular -nis in a page URL', () => {
    expect(fit('halbjahreszeugnisse', OVERVIEW)).toBeGreaterThan(0)
    expect(fit('zeugnissen', OVERVIEW)).toBeGreaterThan(0)
    expect(fit('zeugnisgeld', OVERVIEW)).toBe(0)
  })
  it('prefers the exact Land over a longer name that contains it', () => {
    expect(bestExistingPage('zeugnis sachsen', OVERVIEW, URLS)?.url).toBe(SACHSEN)
    expect(bestExistingPage('zeugnis sachsen anhalt', OVERVIEW, URLS)?.url).toBe(SACHSEN_ANHALT)
  })
  it('stays in the language the term ranks in', () => {
    expect(bestExistingPage('zeugnisgeld', `${U}/en/tools/x`, URLS)).toBeNull()
  })
})

describe('buildWorklist', () => {
  it('flags almost there (position 4–20, ≥ 20 impressions)', () => {
    const w = buildWorklist([row('zeugnisgeld', ZEUGNISGELD, 48, 8.1)], URLS)
    expect(w.map((i) => i.kind)).toEqual(['almost'])
    expect(w[0].page).toBe(ZEUGNISGELD)
  })
  it('ignores terms with too few impressions', () => {
    expect(buildWorklist([row('zeugnisgeld', ZEUGNISGELD, 19, 8)], URLS)).toEqual([])
  })
  it('flags ranks but no clicks (position ≤ 5, CTR < 2 %)', () => {
    const w = buildWorklist([row('zeugnisgeld', ZEUGNISGELD, 100, 3, 1)], URLS)
    expect(w.map((i) => i.kind)).toEqual(['noclick'])
    expect(buildWorklist([row('zeugnisgeld', ZEUGNISGELD, 100, 3, 2)], URLS)).toEqual([])
  })
  it('flags competing pages and sums the term', () => {
    const w = buildWorklist(
      [row('halbjahreszeugnis', OVERVIEW, 30, 30), row('halbjahreszeugnis', NRW, 6, 40)],
      URLS
    )
    const c = w.find((i) => i.kind === 'competing')!
    expect(c.impressions).toBe(36)
    expect(c.page).toBe(OVERVIEW)
    expect(c.pages.map((p) => p.page)).toEqual([OVERVIEW, NRW])
  })
  it('flags a Land term that ranks only on the overview, pointing at the Land page', () => {
    const w = buildWorklist([row('halbjahreszeugnis nrw 2027', OVERVIEW, 16, 9.6)], URLS)
    const m = w.find((i) => i.kind === 'missing')!
    expect(m.suggest).toBe(NRW)
    expect(w.map((i) => i.kind)).toContain('missing')
  })
  it('does not flag the Land term once the Land page ranks', () => {
    const w = buildWorklist(
      [
        row('halbjahreszeugnis nrw 2027', OVERVIEW, 16, 9.6),
        row('halbjahreszeugnis nrw 2027', NRW, 3, 30),
      ],
      URLS
    )
    expect(w.find((i) => i.kind === 'missing')).toBeUndefined()
  })
  it('does not flag a plural term that ranks on the page it fits', () => {
    const w = buildWorklist([row('wann bekommt man halbjahreszeugnisse', OVERVIEW, 11, 5.8)], URLS)
    expect(w.find((i) => i.kind === 'missing')).toBeUndefined()
  })
  it('flags a term that ranks only on a hub as a candidate for a new page', () => {
    const w = buildWorklist([row('notenschlüssel prozent', `${U}/de/ratgeber`, 12, 25)], URLS)
    const m = w.find((i) => i.kind === 'missing')!
    expect(m.suggest).toBeNull()
  })
  it('never flags brand searches as missing', () => {
    expect(buildWorklist([row('bonifatus app', `${U}/de`, 50, 1, 20)], URLS)).toEqual([])
  })
  it('orders by impressions', () => {
    const w = buildWorklist(
      [row('zeugnisgeld', ZEUGNISGELD, 30, 8), row('halbjahreszeugnis sachsen', SACHSEN, 60, 9)],
      URLS
    )
    expect(w.map((i) => i.query)).toEqual(['halbjahreszeugnis sachsen', 'zeugnisgeld'])
  })
})
