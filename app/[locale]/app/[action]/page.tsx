import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import { auth } from '@/auth'
import { AppHeader } from '@/components/layout/AppHeader'
import { Footer } from '@/components/layout/Footer'
import { AppStoreBadges } from '@/components/app-store-badges'

// App links (growth plan B8b): https://bonifatus.com/<locale>/app/<action> opens the app
// on Android (assetlinks.json) and iOS (apple-app-site-association) when it is installed.
// Without the app the same URL lands here: the store links, and the web calculator so the
// grades can be entered right away. Not indexed: it is a hand-off page, not content.

const ACTIONS = ['zeugnis-eintragen'] as const
type Action = (typeof ACTIONS)[number]

type Props = { params: Promise<{ locale: string; action: string }> }

const isAction = (a: string): a is Action => (ACTIONS as readonly string[]).includes(a)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, action } = await params
  if (!isAction(action)) return {}
  const t = await getTranslations({ locale, namespace: 'appLink' })
  return { title: t('metaTitle'), robots: { index: false, follow: false } }
}

export default async function AppLinkPage({ params }: Props) {
  const { locale, action } = await params
  if (!isAction(action)) notFound()
  setRequestLocale(locale)
  const [t, session] = await Promise.all([getTranslations('appLink'), auth()])
  // German readers get the € calculator for Zeugnisgeld; everyone else the points calculator.
  const webHref = locale === 'de' ? '/tools/zeugnisgeld-rechner' : '/tools/grade-reward-calculator'

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <AppHeader variant="public" isAuthed={Boolean(session?.user)} />
      <main className="max-w-lg mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-3">{t('title')}</h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-8">{t('text')}</p>
        <div className="flex justify-center mb-10">
          <AppStoreBadges label={t('storeLabel')} className="items-center" />
        </div>
        <div className="rounded-2xl bg-white dark:bg-neutral-800 shadow-card px-6 py-6">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
            {t('webTitle')}
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300 mb-4">{t('webText')}</p>
          <Link
            href={webHref}
            className="inline-block px-6 py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-colors"
          >
            {t('webButton')}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
