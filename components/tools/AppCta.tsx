'use client'

import { Link } from '@/i18n/navigation'
import { AppStoreBadges } from '@/components/app-store-badges'

/**
 * "Save the grades in the app" on the German grade calculators. The app works without an
 * account (trial mode), so the store badges come first; the web sign-up stays as the
 * second way. Store clicks send `store_click` (source = calculator) to /api/t, sign-up
 * starts are counted on /register as for every other CTA.
 */
export function AppCta({
  title,
  text,
  button,
  storeLabel,
  source,
}: {
  title: string
  text: string
  /** Text of the web sign-up link. */
  button: string
  storeLabel: string
  /** Calculator id for the usage event, e.g. 'notendurchschnitt'. */
  source: string
}) {
  return (
    <aside className="rounded-2xl bg-gradient-to-r from-primary-600 to-secondary-600 p-6 sm:p-8 text-white">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="opacity-90 mb-6">{text}</p>
      <AppStoreBadges
        label={storeLabel}
        className="[&_p]:text-white/80 mb-5"
        onStoreClick={(store) => window.bonifatusTrack?.('store_click', { source, mode: store })}
      />
      <Link
        href="/register"
        className="inline-block text-sm font-semibold underline underline-offset-4 text-white hover:opacity-80"
      >
        {button}
      </Link>
    </aside>
  )
}
