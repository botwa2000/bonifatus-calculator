import { Link } from '@/i18n/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { AppHeader } from '@/components/layout/AppHeader'
import { auth } from '@/auth'
import type { Metadata } from 'next'
import { buildAlternates } from '@/lib/seo/alternates'
import { Footer } from '@/components/layout/Footer'
import { CONTACT_EMAIL } from '@/lib/site'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return {
    title: t('privacyTitle'),
    description: t('privacyDescription'),
    alternates: buildAlternates(locale, '/privacy'),
  }
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const session = await auth()
  const isAuthed = Boolean(session?.user)
  const t = await getTranslations('privacy')
  const tc = await getTranslations('common')
  const tda = await getTranslations('deleteAccountPage')

  const sections: Array<{
    id?: string
    title: string
    desc?: string
    paragraphs?: string[]
    items?: string[]
    link?: { href: string; lead: string; label: string }
  }> = [
    {
      title: t('introTitle'),
      paragraphs: [t('introDesc')],
    },
    {
      title: t('controllerTitle'),
      paragraphs: [t('controllerDesc', { email: CONTACT_EMAIL })],
    },
    {
      title: t('collectTitle'),
      desc: t('collectDesc'),
      items: [
        t('collectL1'),
        t('collectL2'),
        t('collectL3'),
        t('collectL4'),
        t('collectL5'),
        t('collectL6'),
        t('collectL7'),
        t('collectL8'),
      ],
    },
    {
      title: t('useTitle'),
      desc: t('useDesc'),
      items: [t('useL1'), t('useL2'), t('useL3'), t('useL4'), t('useL5')],
    },
    {
      title: t('basisTitle'),
      desc: t('basisDesc'),
      items: [t('basisL1'), t('basisL2'), t('basisL3'), t('basisL4')],
    },
    {
      title: t('storageTitle'),
      desc: t('storageDesc'),
      items: [t('storageL1'), t('storageL2'), t('storageL3')],
    },
    {
      title: t('thirdPartyTitle'),
      desc: t('thirdPartyDesc'),
      items: [
        t('thirdPartyL1'),
        t('thirdPartyL2'),
        t('thirdPartyL3'),
        t('thirdPartyL4'),
        t('thirdPartyL5'),
      ],
    },
    {
      id: 'zeugnis-erinnerung',
      title: t('reminderTitle'),
      desc: t('reminderDesc'),
      items: [t('reminderL1'), t('reminderL2'), t('reminderL3'), t('reminderL4'), t('reminderL5')],
    },
    {
      title: t('cookiesTitle'),
      paragraphs: [t('cookiesDesc')],
    },
    {
      title: t('childrenTitle'),
      desc: t('childrenDesc'),
      items: [t('childrenL1'), t('childrenL2'), t('childrenL3')],
    },
    {
      title: t('rightsTitle'),
      desc: t('rightsDesc'),
      items: [
        t('rightsL1'),
        t('rightsL2'),
        t('rightsL3'),
        t('rightsL4'),
        t('rightsL5'),
        t('rightsL6'),
        t('rightsL7'),
        t('rightsL8'),
      ],
    },
    {
      id: 'delete-account',
      title: t('retentionTitle'),
      paragraphs: [t('retentionDesc')],
      link: { href: '/delete-account', lead: t('deletePageLead'), label: tda('title') },
    },
    {
      title: t('changesTitle'),
      paragraphs: [t('changesDesc')],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <AppHeader variant="public" isAuthed={isAuthed} />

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

          <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">{t('title')}</h1>
          <p className="text-neutral-500 dark:text-neutral-400 mb-8">
            <strong>{t('lastUpdated')}</strong> {t('lastUpdatedDate')}
          </p>

          <div className="prose dark:prose-invert max-w-none space-y-8">
            {sections.map((section) => (
              <section key={section.title} id={section.id} className="scroll-mt-24">
                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-3">
                  {section.title}
                </h2>
                {section.desc && (
                  <p className="text-neutral-600 dark:text-neutral-300 mb-3">{section.desc}</p>
                )}
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="text-neutral-600 dark:text-neutral-300 mb-3">
                    {p}
                  </p>
                ))}
                {section.link && (
                  <p className="text-neutral-600 dark:text-neutral-300 mb-3">
                    {section.link.lead}{' '}
                    <Link
                      href={section.link.href}
                      className="text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 font-semibold"
                    >
                      {section.link.label}
                    </Link>
                  </p>
                )}
                {section.items && (
                  <ul className="list-disc pl-6 text-neutral-600 dark:text-neutral-400 space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-3">
                {t('contactTitle')}
              </h2>
              <p className="text-neutral-600 dark:text-neutral-300">
                {t('contactDesc')}{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
