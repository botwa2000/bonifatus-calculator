import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { auth } from '@/auth'
import { ToolPage } from '@/components/tools/ToolPage'
import { AppCta } from '@/components/tools/AppCta'
import { buildAlternates } from '@/lib/seo/alternates'
import {
  NOTENDURCHSCHNITT_LOCALE,
  NOTENDURCHSCHNITT_PATH,
  notendurchschnittCopy as copy,
} from '@/content/tools/notendurchschnitt'
import { NotendurchschnittRechner } from './NotendurchschnittRechner'

type Params = Promise<{ locale: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  if (locale !== NOTENDURCHSCHNITT_LOCALE) return {}
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: buildAlternates(locale, NOTENDURCHSCHNITT_PATH),
  }
}

export default async function NotendurchschnittPage({ params }: { params: Params }) {
  const { locale } = await params
  // German only: German grades 1–6 and German school rules.
  if (locale !== NOTENDURCHSCHNITT_LOCALE) notFound()
  setRequestLocale(locale)
  const session = await auth()

  return (
    <ToolPage
      locale={locale}
      path={NOTENDURCHSCHNITT_PATH}
      copy={copy}
      isAuthed={Boolean(session?.user)}
      calculator={<NotendurchschnittRechner />}
      notes={[copy.season]}
      cta={<AppCta {...copy.cta} storeLabel={copy.storeLabel} source="notendurchschnitt" />}
      ratgeberSlugs={[
        'halbjahreszeugnis-bedeutung',
        'schlechtes-zeugnis-was-tun',
        'zeugnis-gespraech-fuehren',
        'zeugnisgeld',
      ]}
    />
  )
}
