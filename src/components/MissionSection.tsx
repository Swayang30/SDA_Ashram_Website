'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { missions } from '@/data/mission'
import { useLanguage } from '@/context/LanguageContext'

export default function MissionSection() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const cardWrapRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    let mounted = true
    let ctx: ReturnType<typeof import('gsap').gsap.context> | undefined

    const init = async () => {
      const { gsap, ScrollTrigger } = await import('@/lib/gsap-init')
      if (!mounted || !sectionRef.current || !cardWrapRef.current) return

      const cards = Array.from(
        cardWrapRef.current.querySelectorAll<HTMLElement>('.mscard')
      )
      if (cards.length < 2) return

      const scrollDist = (missions.length - 1) * window.innerHeight * 0.85

      ctx = gsap.context(() => {
        // All cards start off-screen right; first card is fully visible
        gsap.set(cards, { xPercent: 70, opacity: 0 })
        gsap.set(cards[0], { xPercent: 0, opacity: 1 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${scrollDist}`,
            pin: true,
            scrub: 1.8,
            onUpdate: (self) => {
              if (!mounted) return
              setActiveIndex(
                Math.min(missions.length - 1, Math.round(self.progress * (missions.length - 1)))
              )
            },
          },
        })

        for (let i = 0; i < cards.length - 1; i++) {
          // Exit current card left, enter next card from right — simultaneously
          tl.to(cards[i], {
            xPercent: -70,
            opacity: 0,
            duration: 1,
            ease: 'power2.inOut',
          })
          tl.fromTo(
            cards[i + 1],
            { xPercent: 70, opacity: 0 },
            { xPercent: 0, opacity: 1, duration: 1, ease: 'power2.inOut' },
            '<'
          )
        }
      })
    }

    init()

    return () => {
      mounted = false
      ctx?.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="mission"
      className="relative bg-cream flex flex-col"
      style={{ height: '100svh', minHeight: '600px' }}
    >
      {/* Warm dot texture */}
      <div className="absolute inset-0 warm-dots opacity-[0.18] pointer-events-none" />

      {/* Decorative mandala ring */}
      <svg
        className="absolute top-6 right-6 lg:top-8 lg:right-14 pointer-events-none select-none"
        width="72"
        height="72"
        viewBox="0 0 72 72"
        fill="none"
        aria-hidden="true"
        style={{ opacity: 0.06 }}
      >
        <circle cx="36" cy="36" r="32" stroke="#E07A2F" strokeWidth="0.7" />
        <circle cx="36" cy="36" r="22" stroke="#E07A2F" strokeWidth="0.7" />
        <circle cx="36" cy="36" r="12" stroke="#E07A2F" strokeWidth="0.7" />
        <line x1="36" y1="0" x2="36" y2="72" stroke="#E07A2F" strokeWidth="0.7" />
        <line x1="0" y1="36" x2="72" y2="36" stroke="#E07A2F" strokeWidth="0.7" />
        <line x1="10" y1="10" x2="62" y2="62" stroke="#E07A2F" strokeWidth="0.7" />
        <line x1="62" y1="10" x2="10" y2="62" stroke="#E07A2F" strokeWidth="0.7" />
      </svg>

      {/* ══════════════════ HEADER ══════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-20 flex-none flex items-end justify-between px-6 lg:px-14 pt-7 pb-5 border-b border-saffron/15"
      >
        <div>
          <p className="section-label mb-2">Mission & Works</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal leading-none">
            {t.sectionMission}
          </h2>
        </div>

        {/* Ghost counter */}
        <div
          className="flex items-end gap-1.5 select-none"
          aria-label={`Showing mission ${activeIndex + 1} of ${missions.length}`}
        >
          <span
            className="font-display font-light leading-none tabular-nums"
            style={{
              fontSize: 'clamp(38px, 6.5vw, 76px)',
              color: 'rgba(224,122,47,0.2)',
              transition: 'color 0.4s ease',
            }}
          >
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span className="mb-1 text-[10px] text-charcoal/25 tracking-[0.2em] uppercase font-medium leading-none">
            /{String(missions.length).padStart(2, '0')}
          </span>
        </div>
      </motion.div>

      {/* ══════════════════ CARD STAGE ══════════════════ */}
      <div className="relative flex-1 min-h-0 px-5 lg:px-12 py-4">
        <div ref={cardWrapRef} className="relative h-full overflow-hidden">
          {missions.map((mission, i) => (
            <div
              key={mission.slug}
              className="mscard absolute inset-0"
              style={{ willChange: 'transform, opacity' }}
            >
              {/* ─── Card shell ─── */}
              <div
                className="h-full flex flex-col lg:flex-row overflow-hidden"
                style={{
                  border: '1px solid rgba(224,122,47,0.11)',
                  boxShadow: '0 4px 48px rgba(44,28,10,0.09), 0 1px 3px rgba(44,28,10,0.04)',
                }}
              >

                {/* ─── LEFT PANEL: Text Content ─── */}
                <div className="relative min-h-0 flex-1 lg:flex-none lg:w-[43%] bg-cream flex flex-col overflow-hidden px-7 pt-6 pb-5 lg:px-10 lg:pt-9 lg:pb-7 xl:px-14 xl:pt-11 xl:pb-10">

                  {/* Ghost watermark number */}
                  <div
                    className="absolute -right-2 top-1/2 -translate-y-1/2 font-display font-bold select-none pointer-events-none leading-none"
                    style={{
                      fontSize: 'clamp(72px, 11vw, 152px)',
                      color: `${mission.color}0D`,
                    }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  {/* Left accent bar */}
                  <div
                    className="absolute left-0 top-10 bottom-10 w-0.75 rounded-r-full"
                    style={{ backgroundColor: `${mission.color}28` }}
                  />

                  {/* Mission label */}
                  <div className="relative z-10 flex items-center gap-3 flex-none">
                    <span
                      className="inline-block h-px w-7 shrink-0"
                      style={{ backgroundColor: mission.color }}
                    />
                    <span
                      className="text-[10px] font-medium tracking-[0.2em] uppercase"
                      style={{ color: mission.color }}
                    >
                      Mission {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Main text */}
                  <div className="relative z-10 flex-1 flex flex-col justify-center py-4 lg:py-5 min-h-0">
                    <h3
                      className="font-display text-charcoal leading-[1.08] mb-3"
                      style={{ fontSize: 'clamp(26px, 3.4vw, 52px)' }}
                    >
                      {mission.title}
                    </h3>

                    <div
                      className="h-px w-10 mb-4"
                      style={{ backgroundColor: mission.color }}
                    />

                    <p className="text-sm leading-relaxed mb-5 max-w-[34ch] text-charcoal/60">
                      {mission.description}
                    </p>

                    {mission.stats && (
                      <div className="flex flex-wrap gap-6">
                        {mission.stats.map(stat => (
                          <div key={stat.label} className="flex flex-col gap-0.5">
                            <span
                              className="font-display text-2xl leading-none"
                              style={{ color: mission.color }}
                            >
                              {stat.value}
                            </span>
                            <span className="text-[10px] text-charcoal/40 tracking-[0.12em] uppercase mt-0.5">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Learn more CTA */}
                  <div className="relative z-10 flex-none">
                    <Link
                      href={`/mission/${mission.slug}`}
                      className="group inline-flex items-center gap-2"
                      style={{ color: mission.color }}
                    >
                      <span className="text-[11px] font-medium tracking-[0.14em] uppercase border-b border-transparent group-hover:border-current pb-px transition-all duration-200">
                        Learn more
                      </span>
                      <svg
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>

                  {/* Bottom accent bar */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.75"
                    style={{ backgroundColor: mission.color }}
                  />
                </div>

                {/* ─── RIGHT PANEL: Image ─── */}
                <div className="relative h-40 lg:h-auto lg:flex-1 overflow-hidden">
                  <Image
                    src={mission.image}
                    alt={mission.title}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    priority={i === 0}
                  />

                  {/* Mission-color tint */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundColor: mission.color }}
                  />

                  {/* Bottom vignette */}
                  <div className="absolute inset-0 bg-linear-to-t from-saffron-dark/40 via-transparent to-transparent" />

                  {/* Top-left light leak */}
                  <div className="absolute inset-0 bg-linear-to-br from-white/6 via-transparent to-transparent" />

                  {/* Service badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="text-[9px] font-medium tracking-[0.18em] uppercase px-2.5 py-1 text-white/70"
                      style={{
                        backgroundColor: `${mission.color}35`,
                        border: `1px solid ${mission.color}35`,
                        backdropFilter: 'blur(6px)',
                      }}
                    >
                      Ashram Service
                    </span>
                  </div>

                  {/* Short title echo */}
                  <div className="absolute bottom-4 right-5">
                    <p
                      className="font-display text-white/25 text-sm italic tracking-wide"
                      aria-hidden="true"
                    >
                      {mission.shortTitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════ PROGRESS PILLS ══════════════════ */}
      <div
        className="relative z-20 flex-none py-3 flex justify-center items-center gap-1.5"
        role="tablist"
        aria-label="Mission navigation"
      >
        {missions.map((mission, i) => (
          <div
            key={i}
            role="tab"
            aria-selected={i === activeIndex}
            aria-label={`${mission.title}`}
            className="h-1.25 rounded-full"
            style={{
              width: i === activeIndex ? '22px' : '5px',
              backgroundColor:
                i === activeIndex ? '#E07A2F' : 'rgba(224,122,47,0.22)',
              transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
            }}
          />
        ))}
      </div>
    </section>
  )
}
