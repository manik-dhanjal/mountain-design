import localFont from 'next/font/local'
import { site } from '@/data/site'
import './globals.css'

// Instrument Sans for everything, Fragment Mono for numbers and labels, Cedarville Cursive for handwritten notes.
// All three are under the SIL Open Font License (see fonts/).
const sans = localFont({
  src: '../fonts/instrument-sans.woff2',
  weight: '400 700',
  variable: '--font-sans',
  fallback: ['MD Glyphs', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
})
const mono = localFont({
  src: '../fonts/fragment-mono.woff2',
  weight: '400',
  variable: '--font-mono',
  fallback: ['MD Glyphs', 'ui-monospace', 'Menlo', 'Consolas', 'monospace'],
})
// Only the notes use it, and they sit below the first screen, so it is not preloaded.
const hand = localFont({
  src: '../fonts/cedarville-cursive.woff2',
  weight: '400',
  variable: '--font-hand',
  preload: false,
  fallback: ['cursive'],
})

const description = 'Mountain Design & Build designs and builds homes, cottages and resorts in the hills of Uttarakhand, including The Dak Bungalows, six cottages at Mauna in Kumaon.'

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Mountain Design & Build: homes and resorts in the hills of Uttarakhand', template: '%s | Mountain Design & Build' },
  description,
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: 'Mountain Design & Build',
    description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'A Dak Bungalow cottage lit up at dusk among the pines' }],
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
}

export const viewport = { themeColor: '#0e223f' }

const organization = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: site.name,
  slogan: site.tagline,
  url: site.url,
  logo: `${site.url}/brand/icon-512.png`,
  image: `${site.url}/og.jpg`,
  email: site.email,
  telephone: site.phone.replace(/\s/g, ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Mauna, next to Patwari Chowki',
    addressLocality: 'Mauna',
    addressRegion: 'Uttarakhand',
    postalCode: '263138',
    addressCountry: 'IN',
  },
  sameAs: [site.instagram],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable} ${hand.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  )
}
