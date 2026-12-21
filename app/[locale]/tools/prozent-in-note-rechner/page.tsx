import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { auth } from '@/auth'
import { ToolPage } from '@/components/tools/ToolPage'
import { AppCta } from '@/components/tools/AppCta'
import { buildAlternates } from '@/lib/seo/alternates'
import {
  PROZENT_NOTE_LOCALE,
  PROZENT_NOTE_PATH,
  prozentNoteCopy as copy,
} from '@/content/tools/prozent-in-note'
import { ProzentNoteRechner } from './ProzentNoteRechner'

type Params = Promise<{ locale: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  if (locale !== PROZENT_NOTE_LOCALE) return {}
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: buildAlternates(locale, PROZENT_NOTE_PATH),
  }
}

export default async function ProzentInNotePage({ params }: { params: Params }) {
  const { locale } = await params
  // German only: German grading keys (school, KMK Abitur, IHK).
  if (locale !== PROZENT_NOTE_LOCALE) notFound()
  setRequestLocale(locale)
  const session = await auth()

  return (
    <ToolPage
      locale={locale}
      path={PROZENT_NOTE_PATH}
      copy={copy}
      isAuthed={Boolean(session?.user)}
      calculator={<ProzentNoteRechner />}
      cta={<AppCta {...copy.cta} storeLabel={copy.storeLabel} source="prozent" />}
      ratgeberSlugs={[
        'schlechtes-zeugnis-was-tun',
        'zeugnis-gespraech-fuehren',
        'belohnen-ohne-geld',
      ]}
    />
  )
}
