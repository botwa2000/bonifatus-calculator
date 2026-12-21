import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { auth } from '@/auth'
import { ToolPage } from '@/components/tools/ToolPage'
import { AppCta } from '@/components/tools/AppCta'
import { buildAlternates } from '@/lib/seo/alternates'
import { ABITUR_LOCALE, ABITUR_PATH, abiturCopy as copy } from '@/content/tools/abitur'
import { AbiturRechner } from './AbiturRechner'

type Params = Promise<{ locale: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  if (locale !== ABITUR_LOCALE) return {}
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: buildAlternates(locale, ABITUR_PATH),
  }
}

export default async function AbiSchnittRechnerPage({ params }: { params: Params }) {
  const { locale } = await params
  // German only: German Abitur rules (KMK and Länder).
  if (locale !== ABITUR_LOCALE) notFound()
  setRequestLocale(locale)
  const session = await auth()

  return (
    <ToolPage
      locale={locale}
      path={ABITUR_PATH}
      copy={copy}
      isAuthed={Boolean(session?.user)}
      calculator={<AbiturRechner />}
      cta={<AppCta {...copy.cta} storeLabel={copy.storeLabel} source="abitur" />}
      ratgeberSlugs={[
        'zeugnis-gespraech-fuehren',
        'schlechtes-zeugnis-was-tun',
        'belohnen-ohne-geld',
      ]}
    />
  )
}
