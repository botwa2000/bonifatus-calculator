// Shared shape of the German tool pages (components/tools/ToolPage.tsx). Text uses the
// Ratgeber inline markup (components/ratgeber/RichText.tsx): **bold**, [^n] citations,
// [text](/path) links.

export interface ToolTable {
  caption: string
  head: readonly string[]
  rows: readonly (readonly string[])[]
}

export interface ToolSection {
  id: string
  heading: string
  paragraphs: readonly string[]
  /** Rendered after the paragraphs, server-side (crawlable). */
  table?: ToolTable
  /** Optional paragraphs after the table. */
  after?: readonly string[]
}

export interface ToolFaq {
  question: string
  answer: string
}

export interface ToolSource {
  text: string
  url: string
}

export interface ToolCta {
  title: string
  text: string
  button: string
}

export interface ToolPageCopy {
  metaTitle: string
  metaDescription: string
  /** Name in the tools index, footer and "more calculators" block. */
  shortName: string
  shortDescription: string
  h1: string
  subtitle: string
  backLink: string
  faqTitle: string
  sections: readonly ToolSection[]
  faqs: readonly ToolFaq[]
  /** Numbered sources; [^n] in the text links to source n. */
  sourcesTitle?: string
  sources?: readonly ToolSource[]
  cta: ToolCta
}
