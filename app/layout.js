import { Lora } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const lora = Lora({ subsets: ['latin'], variable: '--font-lora' })

export const metadata = {
  title: { default: 'Mountain Design – Get your dream mountain home', template: '%s – Mountain Design' },
  description: 'The Dak Bungalows by Mountain Design & Build: a quiet hamlet of 6 cottages at Mauna, Uttarakhand, on a road going nowhere important.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={lora.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
