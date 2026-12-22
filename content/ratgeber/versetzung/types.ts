import type { RatgeberBlock, RatgeberSource } from '../types'
import type { VersetzungSourceKey } from './sources'

/**
 * One Versetzung page per Land: /de/ratgeber/versetzung-<slug>, for "versetzung <land>".
 * The pages describe the Gymnasium (Sekundarstufe I) unless the text says otherwise.
 *
 * Text fields use the Ratgeber inline markup (components/ratgeber/RichText.tsx); citations
 * name a source key (`[^nw_apo]`), which compileVersetzung() in ./index.ts numbers in
 * reading order, so every page lists exactly the sources it cites.
 */
export interface VersetzungDraft {
  /** Same slug as the Land's Halbjahreszeugnis page (content/ratgeber/laender). */
  slug: string
  name: string
  /** The Land as people search it, when that differs from `name` ("NRW", "RLP"). */
  short?: string
  /** "im Saarland"; default "in <short>". */
  inLand?: string
  /** H1 and <title>; starts with "Versetzung <short>". */
  title: string
  /** Meta description; opens with "Versetzung <short>". */
  description: string
  /** The two facts in the box at the top. */
  facts: { regel: string; chance: string }
  intro: string[]
  /** When a child is versetzt (or why there is no Versetzung). */
  regeln: RatgeberBlock[]
  /** Notenausgleich, or what takes its place in this Land. */
  ausgleich: { heading?: string; blocks: RatgeberBlock[] }
  /** Warnings, Nachprüfung, Probe, Rücktritt: what this Land offers when it gets close. */
  knapp: { heading: string; blocks: RatgeberBlock[] }
  /** Repeating, leaving the Gymnasium. */
  wiederholen: RatgeberBlock[]
  /** One sentence for "what parents do next", tied to this Land's rules. */
  naechsteSchritte: string
  faqs: Array<{ question: string; answer: string }>
}

export interface VersetzungPage extends Omit<VersetzungDraft, 'short' | 'inLand' | 'ausgleich'> {
  short: string
  inLand: string
  path: string
  ausgleich: { heading: string; blocks: RatgeberBlock[] }
  publishedAt: string
  updatedAt: string
  sources: RatgeberSource[]
  /** Source keys in citation order (tests check them against VERSETZUNG_SOURCES). */
  sourceKeys: VersetzungSourceKey[]
}
