import createNextIntlPlugin from 'next-intl/plugin'
import type { NextConfig } from 'next'

const withNextIntl = createNextIntlPlugin()

const nextConfig: NextConfig = {
  output: 'standalone',
  // tesseract.js spawns Node.js workers whose scripts webpack would bundle
  // into .next/server — but those paths aren't present in the standalone
  // output. Keeping it external means it loads from node_modules directly.
  serverExternalPackages: ['tesseract.js'],
  async redirects() {
    // The German blog was one post that repeated /de/ratgeber/schulnoten-belohnen, so Google
    // indexed only one of the two. The Ratgeber is the German home for articles.
    return [
      {
        source: '/de/blog/should-you-pay-kids-for-good-grades',
        destination: '/de/ratgeber/schulnoten-belohnen',
        permanent: true,
      },
      { source: '/de/blog', destination: '/de/ratgeber', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(self), microphone=(), geolocation=()',
          },
        ],
      },
      {
        // iOS app links (B8b): the file has no extension, so name its type.
        source: '/.well-known/apple-app-site-association',
        headers: [{ key: 'Content-Type', value: 'application/json' }],
      },
    ]
  },
}

export default withNextIntl(nextConfig)
