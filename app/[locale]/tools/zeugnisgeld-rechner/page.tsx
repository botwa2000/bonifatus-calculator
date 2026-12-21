import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { auth } from '@/auth'
import { ToolPage } from '@/components/tools/ToolPage'
import { SignupCta } from '@/components/ratgeber/SignupCta'
import { buildAlternates } from '@/lib/seo/alternates'
import {
  ZEUGNISGELD_LOCALE,
  ZEUGNISGELD_PATH,
  zeugnisgeldCopy as copy,
} from '@/content/tools/zeugnisgeld-rechner'
import { ZeugnisgeldRechner } from './ZeugnisgeldRechner'

type Params = Promise<{ locale: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  if (locale !== ZEUGNISGELD_LOCALE) return {}
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: buildAlternates(locale, ZEUGNISGELD_PATH),
  }
}

export default async function ZeugnisgeldRechnerPage({ params }: { params: Params }) {
  const { locale } = await params
  // German only: the rules, grades and amounts are written for German schools.
  if (locale !== ZEUGNISGELD_LOCALE) notFound()
  setRequestLocale(locale)
  const session = await auth()

  return (
    <ToolPage
      locale={locale}
      path={ZEUGNISGELD_PATH}
      copy={copy}
      isAuthed={Boolean(session?.user)}
      calculator={<ZeugnisgeldRechner />}
      notes={[copy.otherSystems, copy.season]}
      // Next step: keep the rule (sign-up; measured in the Ratgeber → calculator funnel).
      cta={<SignupCta {...copy.cta} as="h2" />}
      ratgeberSlugs={[
        'zeugnisgeld',
        'zeugnisgeld-hoehe-nach-klasse',
        'halbjahreszeugnis-bedeutung',
        'belohnen-ohne-geld',
      ]}
    />
  )
}
