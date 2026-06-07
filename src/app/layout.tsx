import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'
import Navbar from '@/components/Navbar'
import LogoReveal from '@/components/LogoReveal'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Swami Debananda Ashram — Nandara, West Bengal',
    template: '%s | Swami Debananda Ashram',
  },
  description:
    'Swami Debananda Ashram — a sanctuary of service, wisdom, and grace in Nandara, West Bengal. Free education, healthcare, elderly care, and spiritual guidance for all.',
  keywords: ['Swami Debananda', 'Ashram', 'Nandara', 'West Bengal', 'Spiritual', 'Seva', 'Vedanta'],
  openGraph: {
    title: 'Swami Debananda Ashram',
    description: 'A sanctuary of service, wisdom, and grace in the heart of West Bengal.',
    siteName: 'Swami Debananda Ashram',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://placehold.co/1200x630/1A0A00/E07A2F?text=Swami+Debananda+Ashram',
        width: 1200,
        height: 630,
        alt: 'Swami Debananda Ashram',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swami Debananda Ashram',
    description: 'A sanctuary of service, wisdom, and grace in Nandara, West Bengal.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="grain">
        <LanguageProvider>
          <LogoReveal />
          <Navbar />
          <main id="main-content">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  )
}
