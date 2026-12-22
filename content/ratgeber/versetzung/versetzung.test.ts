import { describe, expect, it } from 'vitest'
import { VERSETZUNG_DRAFTS } from '@/content/ratgeber/versetzung/drafts'
import {
  VERSETZUNG_PAGES,
  getVersetzungPage,
  getVersetzungPageBySlug,
  versetzungTexts,
} from '@/content/ratgeber/versetzung'
import { VERSETZUNG_SOURCES } from '@/content/ratgeber/versetzung/sources'
import { VERSETZUNG_COPY } from '@/content/ratgeber/versetzung/copy'
import { LAND_PAGES } from '@/content/ratgeber/laender'
import { PUBLIC_PAGES, getPublicPage } from '@/lib/seo/routes'
import { plainText } from '@/components/ratgeber/RichText'

const words = (texts: string[]) =>
  new Set(
    texts
      .map(plainText)
      .join(' ')
      .toLowerCase()
      .split(/[^a-zäöüß0-9]+/)
      .filter((w) => w.length > 3)
  )

describe('Versetzung pages per Land', () => {
  it('has one page per Land, with the same slugs as the Halbjahreszeugnis pages', () => {
    expect(VERSETZUNG_PAGES.map((p) => p.slug)).toEqual(LAND_PAGES.map((p) => p.slug))
    expect(VERSETZUNG_PAGES.map((p) => p.name)).toEqual(LAND_PAGES.map((p) => p.name))
    for (const p of VERSETZUNG_PAGES) {
      expect(p.path).toBe(`/ratgeber/versetzung-${p.slug}`)
      expect(getVersetzungPageBySlug(p.path.split('/').at(-1)!)).toBe(p)
      expect(getVersetzungPage(p.slug)).toBe(p)
    }
    expect(getVersetzungPageBySlug('halbjahreszeugnis-berlin')).toBeUndefined()
  })

  it('titles and descriptions open with the query ("versetzung <land>")', () => {
    for (const p of VERSETZUNG_PAGES) {
      expect(p.title, p.slug).toMatch(new RegExp(`^Versetzung ${p.short}: `))
      expect(p.title.length, p.slug).toBeLessThanOrEqual(65)
      expect(p.description, p.slug).toMatch(new RegExp(`^Versetzung (\\(Vorrücken\\) )?${p.short}`))
      expect(p.description.length, p.slug).toBeLessThanOrEqual(175)
    }
    expect(getVersetzungPage('saarland')?.inLand).toBe('im Saarland')
    expect(getVersetzungPage('nordrhein-westfalen')?.short).toBe('NRW')
  })

  it('are registered in routes.ts (and so the sitemap), German only', () => {
    for (const p of VERSETZUNG_PAGES) expect(getPublicPage(p.path)?.locales).toEqual(['de'])
  })

  it('cite only known sources, number them in order and list every cited one', () => {
    for (const d of VERSETZUNG_DRAFTS)
      for (const t of versetzungTexts(d))
        for (const m of t.matchAll(/\[\^([a-z0-9_]+)\]/g))
          expect(VERSETZUNG_SOURCES).toHaveProperty(m[1])
    for (const p of VERSETZUNG_PAGES) {
      const cited = new Set<number>()
      const texts = [
        ...p.intro,
        p.naechsteSchritte,
        ...[...p.regeln, ...p.ausgleich.blocks, ...p.knapp.blocks, ...p.wiederholen].flatMap((b) =>
          b.type === 'p' || b.type === 'callout'
            ? [b.text]
            : b.type === 'ul' || b.type === 'ol'
              ? b.items
              : []
        ),
        ...p.faqs.flatMap((f) => [f.question, f.answer]),
      ]
      for (const t of texts) for (const m of t.matchAll(/\[\^(\d+)\]/g)) cited.add(Number(m[1]))
      expect([...cited].sort((a, b) => a - b)).toEqual(p.sources.map((_, i) => i + 1))
      expect(p.sources.length, p.slug).toBeGreaterThan(0)
      // Sources are listed by URL (the React key), so a page never lists one twice.
      expect(new Set(p.sources.map((s) => s.url)).size).toBe(p.sources.length)
      for (const s of p.sources) expect(s.url).toMatch(/^https:\/\//)
    }
  })

  it('every source is cited by at least one page', () => {
    const used = new Set(VERSETZUNG_PAGES.flatMap((p) => p.sourceKeys))
    expect(Object.keys(VERSETZUNG_SOURCES).filter((k) => !used.has(k as never))).toEqual([])
  })

  it('link internally only to registered pages', () => {
    const registered = new Set(PUBLIC_PAGES.map((p) => p.path))
    for (const t of [...VERSETZUNG_DRAFTS.flatMap(versetzungTexts), ...VERSETZUNG_COPY.nextSteps])
      for (const m of t.matchAll(/\]\((\/[^)\s]*)\)/g)) expect(registered).toContain(m[1])
  })

  it('every page has rules, a close-call section, repeating rules and FAQs', () => {
    for (const p of VERSETZUNG_PAGES) {
      expect(p.facts.regel.length).toBeGreaterThan(10)
      expect(p.facts.chance.length).toBeGreaterThan(10)
      expect(p.regeln.length, p.slug).toBeGreaterThan(0)
      expect(p.ausgleich.blocks.length, p.slug).toBeGreaterThan(0)
      expect(p.knapp.blocks.length, p.slug).toBeGreaterThan(0)
      expect(p.wiederholen.length, p.slug).toBeGreaterThan(0)
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(3)
    }
    // FAQ questions are unique across all pages (each page's FAQ rich result is its own).
    const questions = VERSETZUNG_PAGES.flatMap((p) => p.faqs.map((f) => f.question))
    const dupes = questions.filter((q, i) => questions.indexOf(q) !== i)
    expect(dupes).toEqual([])
  })

  it('is genuinely written per Land, not one template with the name swapped', () => {
    const sets = VERSETZUNG_DRAFTS.map((d) => words(versetzungTexts(d)))
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        const inter = [...sets[i]].filter((w) => sets[j].has(w)).length
        const jaccard = inter / (sets[i].size + sets[j].size - inter)
        expect(
          jaccard,
          `${VERSETZUNG_DRAFTS[i].slug} vs ${VERSETZUNG_DRAFTS[j].slug}: ${jaccard.toFixed(2)}`
        ).toBeLessThan(0.5)
      }
    }
  })
})
