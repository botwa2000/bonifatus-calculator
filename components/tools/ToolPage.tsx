import type { ReactNode } from 'react'
import { Link } from '@/i18n/navigation'
import { AppHeader } from '@/components/layout/AppHeader'
import { Footer } from '@/components/layout/Footer'
import { RatgeberTeaser } from '@/components/ratgeber/RatgeberTeaser'
import { RichText, plainText, sourceAnchor } from '@/components/ratgeber/RichText'
import { JsonLd, faqPageJsonLd, webApplicationJsonLd } from '@/components/seo/JsonLd'
import { getLocalTools } from '@/content/tools/index'
import type { ToolPageCopy, ToolTable } from '@/content/tools/types'

/**
 * Layout of the German calculators (/de/tools/…): heading, the calculator (a client
 * component, rendered on the server too), notes, the call to action, explanatory sections
 * with tables, FAQ, sources, links to the other calculators and the Ratgeber. Everything
 * except the calculator's interactivity is in the server HTML.
 */
export function ToolPage({
  locale,
  path,
  copy,
  isAuthed,
  calculator,
  notes = [],
  cta,
  ratgeberSlugs,
}: {
  locale: string
  path: string
  copy: ToolPageCopy
  isAuthed: boolean
  calculator: ReactNode
  /** Short lines under the calculator (RichText markup). */
  notes?: readonly string[]
  cta: ReactNode
  ratgeberSlugs: string[]
}) {
  const otherTools = getLocalTools(locale).filter((t) => t.path !== path)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <JsonLd
        data={webApplicationJsonLd({
          locale,
          path,
          name: copy.metaTitle,
          description: copy.metaDescription,
        })}
      />
      <JsonLd
        data={faqPageJsonLd(
          copy.faqs.map((f) => ({ question: f.question, answer: plainText(f.answer) }))
        )}
      />
      <AppHeader variant="public" isAuthed={isAuthed} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-10">
          <Link
            href="/tools"
            className="text-sm text-primary-600 dark:text-primary-400 hover:underline mb-6 inline-block"
          >
            ← {copy.backLink}
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-3">
            {copy.h1}
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-300">{copy.subtitle}</p>
        </div>

        <div className="bg-white dark:bg-neutral-800/50 rounded-2xl p-4 sm:p-8 shadow-card">
          {calculator}
        </div>
        {notes.map((note) => (
          <p
            key={note.slice(0, 40)}
            className="mt-3 text-sm text-neutral-600 dark:text-neutral-300"
          >
            <RichText text={note} />
          </p>
        ))}

        <div className="mt-12">{cta}</div>

        {copy.sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-14 scroll-mt-20">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              {section.heading}
            </h2>
            <div className="space-y-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>
                  <RichText text={p} />
                </p>
              ))}
              {section.table && <ToolTableView table={section.table} />}
              {section.after?.map((p) => (
                <p key={p.slice(0, 40)}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </section>
        ))}

        <section id="faq" className="mt-14 scroll-mt-20">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
            {copy.faqTitle}
          </h2>
          <div className="space-y-6">
            {copy.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  <RichText text={faq.answer} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {copy.sources && copy.sources.length > 0 && (
          <section className="mt-14">
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">
              {copy.sourcesTitle}
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              {copy.sources.map((s, i) => (
                <li key={s.url + i} id={sourceAnchor(i + 1)} className="scroll-mt-20">
                  {s.text}{' '}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 dark:text-primary-400 underline break-all"
                  >
                    {new URL(s.url).hostname}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}

        {otherTools.length > 0 && (
          <nav aria-labelledby="weitere-rechner" className="mt-16">
            <h2
              id="weitere-rechner"
              className="text-lg font-bold text-neutral-900 dark:text-white mb-4"
            >
              Weitere Rechner
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {otherTools.map((tool) => (
                <li key={tool.path}>
                  <Link
                    href={tool.path}
                    className="block h-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white/70 dark:bg-neutral-800/50 p-4 hover:border-primary-400 transition-colors"
                  >
                    <span className="font-semibold text-primary-700 dark:text-primary-300">
                      {tool.name}
                    </span>
                    <span className="block text-sm text-neutral-600 dark:text-neutral-300 mt-1">
                      {tool.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <RatgeberTeaser slugs={ratgeberSlugs} className="mt-16" />
      </main>
      <Footer />
    </div>
  )
}

function ToolTableView({ table }: { table: ToolTable }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-700">
      <table className="w-full text-sm text-left">
        <caption className="caption-top px-4 py-2 text-left text-neutral-600 dark:text-neutral-400">
          {table.caption}
        </caption>
        <thead className="bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white">
          <tr>
            {table.head.map((h) => (
              <th key={h} scope="col" className="px-4 py-2 font-semibold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
          {table.rows.map((row) => (
            <tr key={row.join('|')}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th
                    key={i}
                    scope="row"
                    className="px-4 py-2 font-medium text-neutral-900 dark:text-white whitespace-nowrap"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="px-4 py-2">
                    <RichText text={cell} />
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
