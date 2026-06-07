import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { missions } from '@/data/mission'
import MissionDetailClient from './MissionDetailClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const mission = missions.find(m => m.slug === slug)
  if (!mission) return { title: 'Not Found' }

  return {
    title: mission.title,
    description: mission.description,
    openGraph: {
      title: `${mission.title} | Swami Debananda Ashram`,
      description: mission.description,
      images: [{ url: mission.image, width: 800, height: 600, alt: mission.title }],
    },
  }
}

export function generateStaticParams() {
  return missions.map(m => ({ slug: m.slug }))
}

export default async function MissionDetailPage({ params }: Props) {
  const { slug } = await params
  const mission = missions.find(m => m.slug === slug)
  if (!mission) notFound()

  return <MissionDetailClient mission={mission} />
}
