'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '@/components/Footer'

const quotes = [
  {
    text: 'Serve without expectation. Love without condition. Live with awareness. This is the whole of dharma.',
    attribution: '— Swami Debananda',
  },
  {
    text: 'The Ganga does not ask who is worthy before quenching their thirst. Be like the river — flow towards all who need you.',
    attribution: '— Swami Debananda',
  },
  {
    text: 'A lamp cannot light another lamp unless it is itself lit. First illuminate your own heart with knowledge and compassion.',
    attribution: '— Swami Debananda',
  },
  {
    text: 'The greatest seva is not the food you give, but the dignity you preserve when you give it.',
    attribution: '— Swami Debananda',
  },
]

const timeline = [
  { year: '1952', event: 'Born in a small village in West Bengal; early inclination towards spiritual life and social service from childhood.' },
  { year: '1971', event: 'Renounced worldly life and undertook rigorous tapasya under a revered spiritual teacher in the Himalayas.' },
  { year: '1978', event: 'Returned to West Bengal after years of sadhana; began teaching small groups on Vedanta and selfless service.' },
  { year: '1984', event: 'Founded the Nandara Ashram with the vision of integrating spiritual education with active seva.' },
  { year: '1989', event: 'Established the Ashram School — providing free education to underprivileged children of surrounding villages.' },
  { year: '1995', event: 'Launched the first free medical camp, marking the beginning of the Ashram\'s healthcare mission.' },
  { year: '2003', event: 'Opened the Briddhashram (old age home) offering dignified shelter to abandoned elderly people.' },
  { year: '2010', event: 'Expanded the Hospital and launched the Shibon Shilpo vocational training centre for women and youth.' },
  { year: '2020', event: 'Coordinated massive COVID relief efforts across 50+ villages — food, medicines, and psychological support.' },
  { year: '2025', event: 'Celebrates 41 years of the Ashram; missions now serve over 15,000 beneficiaries annually.' },
]

const galleryImages = [
  'https://placehold.co/600x500/E07A2F/FAF6EE?text=Swamiji+in+Satsang',
  'https://placehold.co/600x500/C85A10/FAF6EE?text=Ashram+Grounds',
  'https://placehold.co/600x500/1A0A00/E07A2F?text=Dhuni+Ceremony',
  'https://placehold.co/600x500/8B4513/FAF6EE?text=With+Children',
  'https://placehold.co/600x500/D2691E/FAF6EE?text=Medical+Camp',
  'https://placehold.co/600x500/2C2C2C/FAF6EE?text=Guru+Purnima',
]

export default function AboutSwamijiClient() {
  const [activeQuote, setActiveQuote] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveQuote(q => (q + 1) % quotes.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-end bg-[#1A0A00] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://placehold.co/1920x1080/1A0A00/E07A2F?text=Swami+Debananda"
            alt="Swami Debananda"
            fill
            className="object-cover opacity-50"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A00] via-[#1A0A00]/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 pb-24 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="section-label text-[#E07A2F] mb-4">Spiritual Guide</p>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#FAF6EE] leading-tight mb-6">
              Swami<br />Debananda
            </h1>
            <div className="sacred-divider max-w-xs">
              <span className="font-display italic text-[#E07A2F]/80 text-base">
                ॐ तत् त्वम् असि
              </span>
            </div>
            <p className="text-[#FAF6EE]/65 text-lg mt-6 max-w-lg leading-relaxed">
              Teacher. Reformer. Servant of the Divine. For over four decades, Swami Debananda has been the living heart of Nandara Ashram.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Biography */}
      <section className="py-24 lg:py-32 bg-[#FAF6EE]">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-6">Biography</p>
            <div className="prose-like space-y-6 text-[#2C2C2C]/75 text-lg leading-relaxed">
              <p className="font-display text-2xl text-[#2C2C2C] leading-relaxed">
                Born in the heartland of West Bengal, Swami Debananda&apos;s spiritual journey began not in grand temples, but in the fields and homes of ordinary people whose suffering moved him from childhood.
              </p>
              <p>
                After years of intense sadhana under a revered Himalayan teacher — where he immersed himself in Vedanta, Bhakti, and the disciplines of tapasya — he returned to West Bengal carrying not just personal realisation but an urgent mission: to build a community where spiritual awakening and active compassion were one and the same thing.
              </p>
              <p>
                In 1984, he founded the Nandara Ashram on a modest plot of land donated by a local farmer. From a few students sitting under a tree, the Ashram has grown into a living institution serving over fifteen thousand people annually through education, healthcare, elder care, vocational training, and social support programs.
              </p>
              <p>
                Swamiji&apos;s teaching style is direct, warm, and deeply practical. He quotes from the Bhagavad Gita and Upanishads not to impress but to illuminate — drawing lines from ancient wisdom to the problems that ordinary people face in their daily lives. His sessions are often punctuated by laughter, by tears, and by profound silences that say more than words.
              </p>
              <p>
                &ldquo;He doesn&apos;t let you keep the dharma at arm&apos;s length,&rdquo; says a long-time disciple. &ldquo;He makes you see that every person you meet is a test of your understanding. Every act of kindness is a prayer. Every moment of suffering — yours or another&apos;s — is an invitation to wake up.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quotes carousel */}
      <section className="py-20 bg-[#1A0A00] overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="section-label text-[#E07A2F] mb-10">Words of Wisdom</p>
          <div className="relative h-48 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeQuote}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="absolute"
              >
                <blockquote className="font-display text-2xl sm:text-3xl text-[#FAF6EE] leading-relaxed italic mb-6">
                  &ldquo;{quotes[activeQuote].text}&rdquo;
                </blockquote>
                <cite className="text-[#E07A2F] text-sm not-italic tracking-wide">
                  {quotes[activeQuote].attribution}
                </cite>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {quotes.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveQuote(i)}
                aria-label={`Quote ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === activeQuote ? 'w-6 h-2 bg-[#E07A2F]' : 'w-2 h-2 bg-[#FAF6EE]/20'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32 bg-[#F0E8D8]">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="section-label mb-4">Journey</p>
            <h2 className="font-display text-4xl lg:text-5xl text-[#2C2C2C]">A Life in Service</h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[3.5rem] top-0 bottom-0 w-px bg-[#E07A2F]/30" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="flex gap-6"
                >
                  <div className="shrink-0 w-16 text-right">
                    <span className="font-display text-[#E07A2F] text-lg font-semibold">{item.year}</span>
                  </div>
                  <div className="relative pt-1">
                    {/* Dot */}
                    <div className="absolute -left-[1.95rem] top-2.5 w-3 h-3 rounded-full bg-[#E07A2F] border-2 border-[#F0E8D8] z-10" />
                    <p className="text-[#2C2C2C]/70 leading-relaxed">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-[#FAF6EE]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-12"
          >
            <p className="section-label mb-4">Gallery</p>
            <h2 className="font-display text-4xl text-[#2C2C2C]">Moments at the Ashram</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="relative overflow-hidden rounded-sm group"
                style={{ aspectRatio: '4/3' }}
              >
                <Image
                  src={img}
                  alt={`Ashram gallery image ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#1A0A00]/0 group-hover:bg-[#1A0A00]/25 transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Back to home */}
      <div className="bg-[#FAF6EE] py-8 text-center border-t border-[#E07A2F]/20">
        <Link href="/" className="btn-outline-saffron">
          &larr; Back to Home
        </Link>
      </div>

      <Footer />
    </>
  )
}
