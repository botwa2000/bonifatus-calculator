import type { RatgeberBlock } from '../types'
import { VERSETZUNG_COPY } from './copy'
import { VERSETZUNG_DRAFTS } from './drafts'
import { VERSETZUNG_SOURCES, type VersetzungSourceKey } from './sources'
import type { VersetzungDraft, VersetzungPage } from './types'

export const VERSETZUNG_LOCALE = 'de'
export const VERSETZUNG_PUBLISHED = '2026-12-22'
export const VERSETZUNG_UPDATED = '2026-12-22'
const PREFIX = 'versetzung-'

export const versetzungPath = (slug: string) => `/ratgeber/${PREFIX}${slug}`

const CITE = /\[\^([a-z0-9_]+)\]/g

function blockTexts(blocks: RatgeberBlock[]): string[] {
  return blocks.flatMap((b) =>
    b.type === 'p' || b.type === 'callout'
      ? [b.text]
      : b.type === 'ul' || b.type === 'ol'
        ? b.items
        : b.type === 'table'
          ? [...b.rows.flat(), b.note ?? '']
          : []
  )
}

/** Every text of a draft in reading order (citations are numbered in this order). */
export function versetzungTexts(d: VersetzungDraft): string[] {
  return [
    ...d.intro,
    ...blockTexts(d.regeln),
    ...blockTexts(d.ausgleich.blocks),
    ...blockTexts(d.knapp.blocks),
    ...blockTexts(d.wiederholen),
    d.naechsteSchritte,
    ...d.faqs.flatMap((f) => [f.question, f.answer]),
  ]
}

function compileVersetzung(d: VersetzungDraft): VersetzungPage {
  const keys: VersetzungSourceKey[] = []
  for (const text of versetzungTexts(d)) {
    for (const m of text.matchAll(CITE)) {
      const key = m[1] as VersetzungSourceKey
      if (!(key in VERSETZUNG_SOURCES)) throw new Error(`${d.slug}: unknown source [^${key}]`)
      if (!keys.includes(key)) keys.push(key)
    }
  }
  const num = (t: string) => t.replace(CITE, (_, k) => `[^${keys.indexOf(k) + 1}]`)
  const blocks = (bs: RatgeberBlock[]): RatgeberBlock[] =>
    bs.map((b) =>
      b.type === 'p' || b.type === 'callout'
        ? { ...b, text: num(b.text) }
        : b.type === 'ul' || b.type === 'ol'
          ? { ...b, items: b.items.map(num) }
          : b
    )
  const short = d.short ?? d.name
  return {
    ...d,
    short,
    inLand: d.inLand ?? `in ${short}`,
    path: versetzungPath(d.slug),
    intro: d.intro.map(num),
    regeln: blocks(d.regeln),
    ausgleich: {
      heading: d.ausgleich.heading ?? VERSETZUNG_COPY.ausgleichHeading,
      blocks: blocks(d.ausgleich.blocks),
    },
    knapp: { ...d.knapp, blocks: blocks(d.knapp.blocks) },
    wiederholen: blocks(d.wiederholen),
    naechsteSchritte: num(d.naechsteSchritte),
    faqs: d.faqs.map((f) => ({ question: num(f.question), answer: num(f.answer) })),
    publishedAt: VERSETZUNG_PUBLISHED,
    updatedAt: VERSETZUNG_UPDATED,
    sourceKeys: keys,
    sources: keys.map((k) => VERSETZUNG_SOURCES[k]),
  }
}

/** The 16 pages, alphabetical by Land. */
export const VERSETZUNG_PAGES: readonly VersetzungPage[] = VERSETZUNG_DRAFTS.map(compileVersetzung)

/** "versetzung-berlin" (the route param after /ratgeber/) → page. */
export function getVersetzungPageBySlug(routeSlug: string): VersetzungPage | undefined {
  return routeSlug.startsWith(PREFIX)
    ? VERSETZUNG_PAGES.find((p) => p.slug === routeSlug.slice(PREFIX.length))
    : undefined
}

/** By Land slug ("berlin"), e.g. to link from the Land's Halbjahreszeugnis page. */
export function getVersetzungPage(slug: string): VersetzungPage | undefined {
  return VERSETZUNG_PAGES.find((p) => p.slug === slug)
}
