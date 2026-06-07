import type { Metadata } from 'next'
import AboutSwamijiClient from './AboutSwamijiClient'

export const metadata: Metadata = {
  title: 'About Swami Debananda',
  description: 'Learn about Swami Debananda — spiritual teacher, social reformer, and the heart of the Nandara Ashram.',
  openGraph: {
    title: 'About Swami Debananda',
    description: 'Spiritual teacher, social reformer, and the heart of the Nandara Ashram.',
    images: [{ url: 'https://placehold.co/1200x630/1A0A00/E07A2F?text=Swami+Debananda', width: 1200, height: 630 }],
  },
}

export default function AboutSwamijiPage() {
  return <AboutSwamijiClient />
}
