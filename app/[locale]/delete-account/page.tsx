import { Link } from '@/i18n/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { AppHeader } from '@/components/layout/AppHeader'
import { auth } from '@/auth'
import type { Metadata } from 'next'
import { buildAlternates } from '@/lib/seo/alternates'
import { Footer } from '@/components/layout/Footer'
import { CONTACT_EMAIL } from '@/lib/site'

/** Support address for deletion requests from people who can no longer sign in. */

/**
 * How to delete an account and what happens to the data. Linked from the Google Play
 * Data safety form ("Delete account URL") and the privacy policy; keep it in step with
 * deleteAccount() in lib/db/queries/profile.ts and docs/store-privacy.md.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return {
    title: t('deleteAccountTitle'),
    description: t('deleteAccountDescription'),
    alternates: buildAlternates(locale, '/delete-account'),
  }
}

export default async function DeleteAccountPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const session = await auth()
  const t = await getTranslations('deleteAccountPage')
  const tc = await getTranslations('common')

  const [emailBefore, emailAfter] = t('emailDesc', { email: '\u0000' }).split('\u0000')
  const sections: Array<{ title: string; ordered?: boolean; items: string[] }> = [
    { title: t('appTitle'), ordered: true, items: [t('appStep1'), t('appStep2'), t('appStep3')] },
    { title: t('webTitle'), ordered: true, items: [t('webStep1'), t('webStep2'), t('webStep3')] },
  ]
  const facts: Array<{ title: string; items: string[] }> = [
    {
      title: t('deletedTitle'),
      items: [t('deletedL1'), t('deletedL2'), t('deletedL3'), t('deletedL4')],
    },
    { title: t('keptTitle'), items: [t('keptL1'), t('keptL2'), t('keptL3')] },
  ]
  const h2 = 'text-2xl font-semibold text-neutral-900 dark:text-white mb-3'
  const body = 'text-neutral-600 dark:text-neutral-300'

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <AppHeader variant="public" isAuthed={Boolean(session?.user)} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-card p-8">
          <div className="mb-8">
            <Link
              href="/"
              className="text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 font-semibold transition-colors duration-normal"
            >
              {tc('backToHome')}
            </Link>
          </div>

          <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">{t('title')}</h1>
          <p className={`${body} mb-8`}>{t('intro')}</p>

          <div className="space-y-8">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className={h2}>{s.title}</h2>
                <ol className={`list-decimal pl-6 space-y-2 ${body}`}>
                  {s.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ol>
              </section>
            ))}

            <section>
              <h2 className={h2}>{t('emailTitle')}</h2>
              <p className={body}>
                {emailBefore}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300"
                >
                  {CONTACT_EMAIL}
                </a>
                {emailAfter}
              </p>
            </section>

            {facts.map((s) => (
              <section key={s.title}>
                <h2 className={h2}>{s.title}</h2>
                <ul className={`list-disc pl-6 space-y-2 ${body}`}>
                  {s.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}

            <section>
              <h2 className={h2}>{t('childrenTitle')}</h2>
              <p className={body}>{t('childrenDesc')}</p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
