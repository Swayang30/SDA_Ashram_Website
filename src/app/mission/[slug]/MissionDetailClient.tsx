'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Mission } from '@/data/mission'
import { missions } from '@/data/mission'
import Footer from '@/components/Footer'

const galleryImages = (slug: string) => [
  `https://placehold.co/800x600/${slug.charCodeAt(0).toString(16).padStart(6, '0').slice(0, 6)}/FAF6EE?text=${encodeURIComponent(slug + ' 1')}`,
  `https://placehold.co/800x600/E07A2F/FAF6EE?text=${encodeURIComponent(slug + ' 2')}`,
  `https://placehold.co/800x600/C85A10/FAF6EE?text=${encodeURIComponent(slug + ' 3')}`,
  `https://placehold.co/800x600/1A0A00/E07A2F?text=${encodeURIComponent(slug + ' 4')}`,
]

export default function MissionDetailClient({ mission }: { mission: Mission }) {
  const related = missions.filter(m => m.slug !== mission.slug).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-96 flex items-end bg-[#1A0A00] overflow-hidden">
        <Image
          src={mission.image}
          alt={mission.title}
          fill
          className="object-cover opacity-60"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to top, ${mission.color}CC 0%, rgba(26,10,0,0.4) 60%, transparent 100%)` }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 pb-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label text-[#E07A2F] mb-3">Mission</p>
            <h1 className="font-display text-5xl lg:text-7xl text-[#FAF6EE] leading-tight">
              {mission.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      {mission.stats && (
        <div className="bg-[#1A0A00] border-b border-[#E07A2F]/20">
          <div className="max-w-4xl mx-auto px-6 py-6 flex flex-wrap gap-8">
            {mission.stats.map(stat => (
              <div key={stat.label}>
                <div className="font-display text-3xl text-[#E07A2F]">{stat.value}</div>
                <div className="text-[#FAF6EE]/50 text-xs mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main content */}
      <section className="py-20 bg-[#FAF6EE]">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="font-display text-2xl text-[#2C2C2C] leading-relaxed mb-8 italic">
              {mission.description}
            </p>
            <div className="h-px bg-[#E07A2F]/20 mb-8" />
            <p className="text-[#2C2C2C]/70 text-lg leading-relaxed">
              {mission.fullDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-20 bg-[#FAF6EE]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="section-label mb-6">Gallery</p>
          <div className="grid grid-cols-2 gap-3">
            {galleryImages(mission.slug).map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative overflow-hidden rounded-sm group"
                style={{ aspectRatio: '4/3' }}
              >
                <Image
                  src={img}
                  alt={`${mission.title} gallery ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-[400ms]"
                  sizes="(max-width: 768px) 50vw, 400px"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related missions */}
      <section className="py-16 bg-[#F0E8D8]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="section-label mb-8">More Missions</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map(m => (
              <Link
                key={m.slug}
                href={`/mission/${m.slug}`}
                className="group block relative h-48 overflow-hidden bg-[#1A0A00] rounded-sm"
              >
                <Image
                  src={m.image}
                  alt={m.title}
                  fill
                  className="object-cover opacity-60 group-hover:opacity-70 group-hover:scale-105 transition-all duration-[400ms]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A00]/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-[#FAF6EE]/60 text-xs uppercase tracking-wider mb-1">Mission</p>
                  <p className="font-display text-[#FAF6EE] text-xl">{m.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Back */}
      <div className="bg-[#FAF6EE] py-8 text-center border-t border-[#E07A2F]/20">
        <Link href="/#mission" className="btn-outline-saffron">
          &larr; All Mission Works
        </Link>
      </div>

      <Footer />
    </>
  )
}
