'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import { events, getEventsByType } from '@/data/events'
import Calendar from './Calendar'
import { useLanguage } from '@/context/LanguageContext'

const catColor: Record<string, string> = {
  Spiritual: '#E07A2F',
  Healthcare: '#C85A10',
  'Social Service': '#8B4513',
  Wellness: '#A0522D',
  'Annual Festival': '#D2691E',
}
const getColor = (cat: string) => catColor[cat] ?? '#E07A2F'

function PastEventRow({
  event,
  index,
}: {
  event: (typeof events)[0]
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-12px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
      className="flex gap-3 group"
    >
      {/* Date: w-14 = 56px, right-aligned */}
      <div className="shrink-0 w-14 text-right">
        <div className="font-display text-[26px] text-saffron leading-none">
          {format(parseISO(event.date), 'd')}
        </div>
        <div className="text-[10px] text-charcoal/45 uppercase tracking-wider mt-0.5">
          {format(parseISO(event.date), 'MMM')}
        </div>
      </div>

      {/* Dot — gap-3 (12px) + w-2 (8px) → center at 56+12+4 = 72px = left-[4.5rem] on parent */}
      <div className="shrink-0 mt-2 w-2 h-2 rounded-full border border-saffron/35 bg-parchment group-hover:bg-saffron/20 group-hover:border-saffron transition-all duration-200" />

      {/* Content */}
      <div className="flex-1 flex gap-4 min-w-0 -mt-0.5">
        <div className="flex-1 min-w-0">
          <span
            className="event-date-badge inline-block mb-2"
            style={{ backgroundColor: getColor(event.category) }}
          >
            {event.category}
          </span>
          <h4 className="font-display text-[18px] text-charcoal group-hover:text-saffron transition-colors leading-tight mb-1.5">
            {event.title}
          </h4>
          <p className="text-charcoal/55 text-sm leading-relaxed line-clamp-2">
            {event.description}
          </p>
        </div>

        <div className="shrink-0 w-17 h-17 overflow-hidden bg-[#E8DCC8]">
          <Image
            src={event.image}
            alt={event.title}
            width={68}
            height={68}
            unoptimized
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      </div>
    </motion.div>
  )
}

export default function EventsSection() {
  const { t } = useLanguage()
  const pastEvents = getEventsByType('past')
  const presentEvent = getEventsByType('present')[0]
  const upcomingEvents = getEventsByType('upcoming')

  const upcomingRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mounted = true
    let ctx: ReturnType<typeof import('gsap').gsap.context> | undefined

    const init = async () => {
      const { gsap, ScrollTrigger } = await import('@/lib/gsap-init')
      const section = upcomingRef.current
      const track = trackRef.current
      if (!mounted || !section || !track) return

      ctx = gsap.context(() => {
        const getTravel = () => track.scrollWidth - section.clientWidth

        gsap.to(track, {
          x: () => -getTravel(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getTravel()}`,
            pin: true,
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        })
      })
    }

    init()

    return () => {
      mounted = false
      ctx?.revert()
    }
  }, [])

  return (
    <section id="events" className="bg-parchment">

      {/* ════════════════ HEADER + PAST + PRESENT ════════════════ */}
      <div className="max-w-7xl mx-auto px-6 pt-24 lg:pt-32 pb-24">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Ashram Life</p>
          <h2 className="font-display text-4xl lg:text-6xl text-charcoal">
            {t.sectionEvents}
          </h2>
        </motion.div>

        {/* Two-column: past events (left) + sticky present (right) */}
        <div className="grid lg:grid-cols-[1fr_400px] gap-10 xl:gap-14">

          {/* LEFT — past events timeline */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display text-2xl text-charcoal">{t.pastEvents}</h3>
              <span className="text-xs text-charcoal/40 border border-saffron/25 px-3 py-1">
                Last 30 Days
              </span>
            </div>

            {/* Timeline wrapper */}
            <div className="relative">
              {/* Vertical gradient line at dot center (72px = 4.5rem from left) */}
              <div className="absolute left-18 top-2 bottom-4 w-px bg-linear-to-b from-saffron/35 via-saffron/15 to-transparent" />

              <div className="space-y-7">
                {pastEvents.map((event, i) => (
                  <PastEventRow key={event.id} event={event} index={i} />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — sticky present event */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            {presentEvent && (
              <motion.div
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                className="bg-[#8B4513] overflow-hidden"
              >
                {/* Live header */}
                <div className="px-6 pt-6 pb-4 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                      </span>
                      <span className="text-green-400 text-[10px] font-medium tracking-[0.15em] uppercase">
                        Live Now
                      </span>
                    </div>
                    <span className="event-date-badge">{t.presentEvents}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-cream/40 text-[10px] tracking-wider uppercase">
                      {format(parseISO(presentEvent.date), 'MMM d')}
                    </div>
                    {presentEvent.endDate && (
                      <div className="text-cream/25 text-[10px]">
                        thru {format(parseISO(presentEvent.endDate), 'MMM d')}
                      </div>
                    )}
                  </div>
                </div>

                {/* Event image */}
                <div className="relative h-52 overflow-hidden mx-4 mb-4">
                  <Image
                    src={presentEvent.image}
                    alt={presentEvent.title}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="400px"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#8B4513]/80 to-transparent" />
                </div>

                <div className="px-6 pb-6">
                  <h3 className="font-display text-2xl lg:text-[28px] text-cream mb-3 leading-tight">
                    {presentEvent.title}
                  </h3>
                  <p className="text-cream/60 text-sm leading-relaxed mb-5">
                    {presentEvent.description}
                  </p>

                  {/* Photo thumbnails */}
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {[
                      { hex: 'E07A2F', n: 1 },
                      { hex: 'C85A10', n: 2 },
                      { hex: '8B4513', n: 3 },
                    ].map(({ hex, n }) => (
                      <div key={n} className="h-20 overflow-hidden">
                        <Image
                          src={`https://placehold.co/200x150/${hex}/FAF6EE?text=Photo+${n}`}
                          alt={`Event photo ${n}`}
                          width={200}
                          height={150}
                          unoptimized
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>

                  <a href="#" className="btn-saffron w-full justify-center text-xs">
                    See Full Coverage
                  </a>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* ════════════════ UPCOMING — GSAP HORIZONTAL SCROLL ════════════════ */}
      <div
        ref={upcomingRef}
        className="relative flex flex-col overflow-hidden bg-parchment"
        style={{ height: '100svh', minHeight: '560px' }}
      >
        {/* Warm dot texture */}
        <div className="absolute inset-0 warm-dots opacity-[0.18] pointer-events-none" />

        {/* Sub-header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="relative z-10 flex-none flex items-end justify-between px-6 lg:px-12 pt-10 pb-6 border-b border-saffron/15"
        >
          <div>
            <p className="section-label mb-2">Coming Up</p>
            <h3 className="font-display text-3xl lg:text-4xl text-charcoal leading-none">
              {t.upcomingEvents}
            </h3>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden sm:flex items-center gap-1.5 text-charcoal/35 text-[10px] tracking-widest uppercase select-none">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              Scroll
            </span>
            <a href="#" className="btn-outline-saffron text-xs hidden sm:inline-flex py-2 px-5">
              {t.viewAllEvents}
            </a>
          </div>
        </motion.div>

        {/* Horizontal track container — overflow-hidden clips off-screen cards */}
        <div className="flex-1 min-h-0 overflow-hidden">
          <div
            ref={trackRef}
            className="flex h-full"
            style={{
              paddingLeft: 'clamp(24px, 4vw, 48px)',
              paddingRight: 'clamp(48px, 8vw, 120px)',
              paddingTop: '24px',
              paddingBottom: '28px',
              gap: 'clamp(16px, 2vw, 24px)',
              width: 'max-content',
            }}
          >
            {upcomingEvents.map((event, i) => (
              <div
                key={event.id}
                className="relative shrink-0 flex flex-col overflow-hidden"
                style={{
                  width: 'clamp(260px, 33vw, 420px)',
                  boxShadow: '0 4px 40px rgba(44,28,10,0.10)',
                  border: '1px solid rgba(224,122,47,0.10)',
                }}
              >
                {/* Image — 55% of card height */}
                <div className="relative overflow-hidden" style={{ flex: '0 0 55%' }}>
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="420px"
                    priority={i < 2}
                  />
                  {/* Color tint */}
                  <div
                    className="absolute inset-0 opacity-[0.18]"
                    style={{ backgroundColor: getColor(event.category) }}
                  />
                  {/* Bottom vignette */}
                  <div className="absolute inset-0 bg-linear-to-t from-saffron-dark/65 via-transparent to-transparent" />

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="event-date-badge"
                      style={{ backgroundColor: getColor(event.category) }}
                    >
                      {event.category}
                    </span>
                  </div>

                  {/* Date overlay */}
                  <div className="absolute bottom-4 right-4 text-right">
                    <div className="font-display text-[28px] text-white/65 leading-none">
                      {format(parseISO(event.date), 'd')}
                    </div>
                    <div className="text-white/45 text-[10px] uppercase tracking-wider">
                      {format(parseISO(event.date), 'MMM yyyy')}
                    </div>
                  </div>
                </div>

                {/* Content — remaining 45% */}
                <div className="relative flex-1 flex flex-col justify-between bg-saffron-dark px-6 py-5 overflow-hidden">

                  <div className="min-h-0">
                    <div
                      className="text-[10px] tracking-[0.12em] uppercase mb-2"
                      style={{ color: `${getColor(event.category)}99` }}
                    >
                      {event.endDate
                        ? `${format(parseISO(event.date), 'MMM d')} — ${format(parseISO(event.endDate), 'MMM d, yyyy')}`
                        : format(parseISO(event.date), 'MMMM d, yyyy')}
                    </div>
                    <h4 className="font-display text-xl lg:text-[22px] text-cream leading-tight mb-2">
                      {event.title}
                    </h4>
                    <p className="text-cream/55 text-sm leading-relaxed line-clamp-3">
                      {event.description}
                    </p>
                  </div>

                  <a
                    href="#"
                    className="group inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase mt-4 flex-none"
                    style={{ color: getColor(event.category) }}
                  >
                    <span className="border-b border-transparent group-hover:border-current pb-px transition-all duration-200">
                      Register Interest
                    </span>
                    <svg
                      className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>

                  {/* Bottom category accent */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[2.5px]"
                    style={{ backgroundColor: getColor(event.category) }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-4 right-6 lg:right-12 z-10 flex items-center gap-2 text-charcoal/28 text-[10px] tracking-widest uppercase select-none pointer-events-none">
          <span>Scroll to explore</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>

      {/* ════════════════ CALENDAR ════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-6 py-24 lg:py-32"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-2xl text-charcoal">Event Calendar</h3>
          <div className="flex items-center gap-2 text-xs text-charcoal/50">
            <span className="calendar-day-dot inline-block" />
            <span>Event</span>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <Calendar />
          <div className="space-y-4">
            <p className="text-charcoal/60 text-sm leading-relaxed">
              The Ashram calendar is filled with festivals, social programs, spiritual observances, and community events throughout the year. Click any highlighted date to see what&apos;s happening.
            </p>
            <div className="bg-cream p-5 card-warm">
              <h4 className="font-display text-xl text-charcoal mb-3">Stay Updated</h4>
              <p className="text-charcoal/60 text-sm mb-4">
                Subscribe to receive Ashram event updates directly in your inbox.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 text-sm border border-saffron/30 bg-transparent outline-none focus:border-saffron transition-colors text-charcoal placeholder:text-charcoal/30"
                  aria-label="Email for event updates"
                />
                <button className="btn-saffron py-2 px-4 text-xs">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
