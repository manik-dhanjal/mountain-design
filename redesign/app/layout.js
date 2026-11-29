import localFont from 'next/font/local'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { site } from '@/data/site'
import './globals.css'

// Libre Caslon (headings and text) and Cabin (navigation, buttons, figures). See fonts/README.md.
const display = localFont({
  src: '../fonts/caslon-display-400.woff2',
  weight: '400',
  variable: '--font-display',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})
const serif = localFont({
  src: '../fonts/caslon-text-400.woff2',
  weight: '400',
  variable: '--font-serif',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})
// Italic is only used for captions, which sit below the first screen, so it is not preloaded.
const italic = localFont({
  src: '../fonts/caslon-text-400-italic.woff2',
  weight: '400',
  style: 'italic',
  variable: '--font-italic',
  preload: false,
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})
const sans = localFont({
  src: '../fonts/cabin-variable.woff2',
  weight: '400 700',
  variable: '--font-sans',
  declarations: [{ prop: 'font-stretch', value: '75% 100%' }],
  fallback: ['system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
})

const description = 'The Dak Bungalows: six cottages on a quiet road in Mauna, in the Kumaon hills of Uttarakhand, designed and built by Mountain Design & Build. Three bedrooms, about 3,600 sq ft each.'

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'The Dak Bungalows, Mauna | Mountain Design & Build', template: '%s | Mountain Design & Build' },
  description,
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: 'The Dak Bungalows, Mauna',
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
    streetAddress: site.address.lines[0],
    addressLocality: 'Mauna',
    addressRegion: 'Uttarakhand',
    postalCode: '263138',
    addressCountry: 'IN',
  },
  sameAs: [site.instagram],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${serif.variable} ${italic.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  )
}
