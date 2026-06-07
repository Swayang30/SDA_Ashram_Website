'use client'

import { useEffect, useRef, type ReactElement } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { mainFocusPoints } from '@/data/mainFocus'
import { useLanguage } from '@/context/LanguageContext'

const icons: Record<string, ReactElement> = {
  om: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12a4 4 0 004 4m0-8a4 4 0 014 4" strokeLinecap="round" />
      <path d="M12 8v1m0 6v1" strokeLinecap="round" />
    </svg>
  ),
  hands: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
    </svg>
  ),
  community: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
    </svg>
  ),
  leaf: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a23.55 23.55 0 01-1.585 8.223 23.57 23.57 0 01-7.182 9.394C11.5 23.5 11 23.5 10.234 23c-3.25-2.25-5.5-5.5-7-9.5C2.455 11.478 2 9.25 2 7V5.774c0-.54.384-1.006.917-1.096C5.545 3.232 8.245 3 11 3z" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
}

// ── Portrait block — frame design preserved exactly ──
function PortraitBlock({ priority = false }: { priority?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        {/* Mandala rings */}
        <svg
          width="560" height="560" viewBox="0 0 560 560" fill="none"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
          style={{ opacity: 0.055 }}
          aria-hidden="true"
        >
          <circle cx="280" cy="280" r="270" stroke="#E07A2F" strokeWidth="1" />
          <circle cx="280" cy="280" r="220" stroke="#E07A2F" strokeWidth="0.8" />
          <circle cx="280" cy="280" r="168" stroke="#E07A2F" strokeWidth="0.8" />
          <circle cx="280" cy="280" r="116" stroke="#E07A2F" strokeWidth="0.6" />
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((deg) => (
            <line
              key={deg}
              x1="280" y1="10" x2="280" y2="550"
              stroke="#E07A2F" strokeWidth="0.5" strokeOpacity="0.6"
              transform={`rotate(${deg} 280 280)`}
            />
          ))}
        </svg>

        {/* Saffron halo */}
        <div
          className="absolute -inset-6 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 90% at 50% 60%, rgba(224,122,47,0.14) 0%, transparent 70%)',
          }}
        />

        {/* Portrait frame — UNTOUCHED */}
        <div
          className="relative overflow-hidden"
          style={{
            width: 296,
            height: 400,
            border: '1px solid rgba(224,122,47,0.22)',
            boxShadow:
              '0 0 0 6px rgba(250,246,238,1), 0 0 0 7px rgba(224,122,47,0.12), 0 24px 80px rgba(26,10,0,0.16), 0 4px 16px rgba(26,10,0,0.08)',
          }}
        >
          <div className="absolute top-0 left-0 z-10 pointer-events-none">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M2 26 L2 2 L26 2" stroke="#E07A2F" strokeWidth="1.5" strokeOpacity="0.55" />
            </svg>
          </div>
          <div className="absolute top-0 right-0 z-10 pointer-events-none">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M26 26 L26 2 L2 2" stroke="#E07A2F" strokeWidth="1.5" strokeOpacity="0.55" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 z-10 pointer-events-none">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M2 2 L2 26 L26 26" stroke="#E07A2F" strokeWidth="1.5" strokeOpacity="0.55" />
            </svg>
          </div>
          <div className="absolute bottom-0 right-0 z-10 pointer-events-none">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M26 2 L26 26 L2 26" stroke="#E07A2F" strokeWidth="1.5" strokeOpacity="0.55" />
            </svg>
          </div>

          <Image
            src="/G10.jpg"
            alt="Swami Debananda — Founder and Spiritual Director"
            fill
            className="object-cover object-[center_12%]"
            sizes="296px"
            priority={priority}
          />

          <div className="absolute bottom-0 inset-x-0 h-28 bg-linear-to-t from-saffron-dark/72 via-saffron-dark/30 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 pb-4 text-center z-10">
            <p
              className="font-display italic text-cream/92 leading-tight"
              style={{ fontSize: '1.15rem', textShadow: '0 1px 12px rgba(26,10,0,0.8)' }}
            >
              Swami Debananda
            </p>
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="mt-5 text-center">
        <p className="section-label text-saffron/60 mb-2 tracking-[0.22em]">
          Founder &amp; Spiritual Director
        </p>
        <p className="font-display text-saffron/45" style={{ fontSize: '1.25rem' }}>
          सत्यं शिवं सुन्दरम्
        </p>
      </div>
    </div>
  )
}

// ── Philosophy card — mirrored per side ──
// compact=true: used in the pinned desktop layout (smaller padding, 2-line description)
// compact=false: used in the mobile full-scroll layout
function PhilosophyCard({
  point,
  side,
  compact = false,
}: {
  point: (typeof mainFocusPoints)[0]
  side: 'left' | 'right'
  compact?: boolean
}) {
  const isRight = side === 'right'

  if (compact) {
    return (
      <div
        className={`relative overflow-hidden ${isRight ? 'text-right' : 'text-left'}`}
        style={{ borderBottom: '1px solid rgba(224,122,47,0.13)', paddingBottom: 16, paddingTop: 4 }}
      >
        {/* Ghost watermark number */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 font-display font-bold leading-none select-none pointer-events-none ${isRight ? 'left-0' : 'right-0'}`}
          style={{ fontSize: 'clamp(54px,6vw,84px)', color: 'rgba(224,122,47,0.055)' }}
          aria-hidden="true"
        >
          {point.number}
        </div>

        {/* Badge + icon row */}
        <div className={`relative flex items-center gap-3 mb-3 ${isRight ? 'justify-end' : 'justify-start'}`}>
          {isRight && (
            <div
              className="flex items-center justify-center text-saffron"
              style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(224,122,47,0.09)' }}
            >
              {icons[point.icon]}
            </div>
          )}
          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 46, height: 46,
              border: '1px solid rgba(224,122,47,0.26)',
              background: 'rgba(224,122,47,0.07)',
            }}
          >
            <span className="font-display font-light text-saffron leading-none tabular-nums" style={{ fontSize: '1.05rem' }}>
              {point.number}
            </span>
          </div>
          {!isRight && (
            <div
              className="flex items-center justify-center text-saffron"
              style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(224,122,47,0.09)' }}
            >
              {icons[point.icon]}
            </div>
          )}
        </div>

        {/* Subtitle */}
        <p className="relative text-saffron/60 mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
          {point.subtitle}
        </p>

        {/* Title */}
        <h3 className="relative font-display text-charcoal leading-snug mb-2.5" style={{ fontSize: 'clamp(20px,1.9vw,28px)' }}>
          {point.title}
        </h3>

        {/* Saffron rule */}
        <div className={`relative h-px w-9 mb-3 ${isRight ? 'ml-auto' : ''}`} style={{ background: '#E07A2F' }} />

        {/* Description — 2 lines */}
        <p
          className="relative text-charcoal/55 leading-relaxed"
          style={{
            fontSize: '0.88rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {point.description}
        </p>
      </div>
    )
  }

  // Full card for mobile
  return (
    <div className={`relative py-10 ${isRight ? 'text-right' : 'text-left'}`}>
      {/* Ghost watermark number */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 font-display font-bold leading-none select-none pointer-events-none ${isRight ? 'left-0' : 'right-0'}`}
        style={{ fontSize: 'clamp(64px,9vw,112px)', color: 'rgba(224,122,47,0.055)' }}
        aria-hidden="true"
      >
        {point.number}
      </div>

      {/* Badge + icon row */}
      <div className={`flex items-center gap-3 mb-5 ${isRight ? 'justify-end' : 'justify-start'}`}>
        {isRight && (
          <div
            className="flex items-center justify-center text-saffron"
            style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(224,122,47,0.09)' }}
          >
            {icons[point.icon]}
          </div>
        )}
        <div
          className="flex items-center justify-center shrink-0"
          style={{
            width: 46, height: 46,
            border: '1px solid rgba(224,122,47,0.24)',
            background: 'rgba(224,122,47,0.065)',
          }}
        >
          <span className="font-display font-light text-saffron leading-none tabular-nums" style={{ fontSize: '1.1rem' }}>
            {point.number}
          </span>
        </div>
        {!isRight && (
          <div
            className="flex items-center justify-center text-saffron"
            style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(224,122,47,0.09)' }}
          >
            {icons[point.icon]}
          </div>
        )}
      </div>

      {/* Subtitle */}
      <p className="section-label text-saffron/60 mb-2 tracking-[0.18em]">{point.subtitle}</p>

      {/* Title */}
      <h3 className="font-display text-charcoal leading-tight mb-3" style={{ fontSize: 'clamp(22px,2.2vw,33px)' }}>
        {point.title}
      </h3>

      {/* Saffron rule */}
      <div className={`h-px w-9 mb-4 ${isRight ? 'ml-auto' : ''}`} style={{ background: '#E07A2F' }} />

      {/* Description */}
      <p className="text-charcoal/60 leading-relaxed text-sm">{point.description}</p>

      {/* Bottom border */}
      <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: 'rgba(224,122,47,0.11)' }} />
    </div>
  )
}

export default function MainFocusSection() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  // Index 0=card1(left), 1=card2(right), 2=card3(left), 3=card4(right), 4=card5(left)
  const portraitDesktopRef = useRef<HTMLDivElement>(null)
  const desktopCardRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null, null])

  useEffect(() => {
    let mounted = true
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let ctx: any

    const init = async () => {
      const { gsap, ScrollTrigger } = await import('@/lib/gsap-init')
      if (!mounted || !sectionRef.current) return

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const isDesktop = window.innerWidth >= 1024

      ctx = gsap.context(() => {
        if (prefersReducedMotion) {
          gsap.set(
            [portraitDesktopRef.current, ...desktopCardRefs.current.filter(Boolean)],
            { opacity: 1, x: 0, scale: 1 }
          )
          return
        }

        if (isDesktop) {
          // 55vh per card step × 4 steps = total pin scroll distance
          const STEP = window.innerHeight * 0.55
          const totalScroll = 4 * STEP

          const portrait = portraitDesktopRef.current
          const cards = desktopCardRefs.current

          // ── Single timeline pinned to viewport ──
          // scrub: 0.5 → buttery 0.5s lag between scroll and animation.
          // duration: 0.1 per card → each card snaps in over only 10% of one STEP
          //   (≈ 60px of scroll) — feels practically instant, like ryanringer-duffy.com.
          // Positions 0,1,2,3,3.9 → 1 STEP of scroll between each reveal.
          // Timeline total = 3.9 + 0.1 = 4.0 units = totalScroll exactly.
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: `+=${totalScroll}`,
              pin: true,
              anticipatePin: 1,
              scrub: 0.5,
            },
          })

          // Portrait
          tl.fromTo(portrait, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.1, ease: 'none' }, 0)
          // Card 1 (left) — appears the moment pin starts
          tl.fromTo(cards[0], { opacity: 0, x: -52 }, { opacity: 1, x: 0, duration: 0.1, ease: 'none' }, 0)
          // Card 2 (right) — after 1 × STEP scroll
          tl.fromTo(cards[1], { opacity: 0, x: 52 }, { opacity: 1, x: 0, duration: 0.1, ease: 'none' }, 1)
          // Card 3 (left) — after 2 × STEP scroll
          tl.fromTo(cards[2], { opacity: 0, x: -52 }, { opacity: 1, x: 0, duration: 0.1, ease: 'none' }, 2)
          // Card 4 (right) — after 3 × STEP scroll
          tl.fromTo(cards[3], { opacity: 0, x: 52 }, { opacity: 1, x: 0, duration: 0.1, ease: 'none' }, 3)
          // Card 5 (left) — finishes at timeline end (t=4.0 = pin end)
          tl.fromTo(cards[4], { opacity: 0, x: -52 }, { opacity: 1, x: 0, duration: 0.1, ease: 'none' }, 3.9)
        } else {
          // ── MOBILE: no pin, cards fade up one by one ──
          const mobilePortrait = sectionRef.current?.querySelector<HTMLElement>('[data-mob="portrait"]')
          if (mobilePortrait) {
            gsap.fromTo(mobilePortrait,
              { opacity: 0, y: 36 },
              {
                opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
                scrollTrigger: { trigger: mobilePortrait, start: 'top 84%', toggleActions: 'play none none none' },
              }
            )
          }
          sectionRef.current?.querySelectorAll<HTMLElement>('[data-mob="card"]').forEach((card) => {
            gsap.fromTo(card,
              { opacity: 0, y: 44 },
              {
                opacity: 1, y: 0, duration: 0.82, ease: 'power3.out',
                scrollTrigger: { trigger: card, start: 'top 84%', toggleActions: 'play none none none' },
              }
            )
          })
        }

        void ScrollTrigger
      }, sectionRef)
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
      id="main-focus"
      // Desktop: h-screen so the pinned section fills exactly one viewport.
      // overflow-hidden intentionally omitted — it breaks position:sticky.
      className="relative bg-cream lg:h-screen lg:flex lg:flex-col"
    >
      {/* Warm dot texture */}
      <div className="absolute inset-0 warm-dots opacity-[0.15] pointer-events-none" />

      {/* Ambient top glow */}
      <div
        className="absolute top-0 inset-x-0 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 350px at 50% 0%, rgba(224,122,47,0.06) 0%, transparent 100%)',
        }}
      />

      {/* ════════ HEADER ════════ */}
      <div className="relative z-10 shrink-0 text-center px-6 pt-16 pb-8 lg:pt-6 lg:pb-3">
        <p className="section-label mb-3 lg:mb-2">Our Philosophy</p>
        <h2 className="font-display text-5xl lg:text-[52px] text-charcoal leading-tight mb-5 lg:mb-4">
          {t.sectionMainFocus}
        </h2>
        <div className="flex items-center justify-center gap-5">
          <div className="h-px w-16 bg-linear-to-r from-transparent to-saffron/60" />
          <svg viewBox="0 0 40 24" className="w-11 h-6 text-saffron" fill="currentColor" aria-hidden="true">
            <path d="M20 12 C20 6, 14 2, 8 4 C12 6, 14 10, 20 12 Z" opacity="0.7" />
            <path d="M20 12 C20 6, 26 2, 32 4 C28 6, 26 10, 20 12 Z" opacity="0.7" />
            <path d="M20 12 C14 12, 10 8, 10 4 C14 6, 18 8, 20 12 Z" opacity="0.5" />
            <path d="M20 12 C26 12, 30 8, 30 4 C26 6, 22 8, 20 12 Z" opacity="0.5" />
            <circle cx="20" cy="14" r="2.5" />
          </svg>
          <div className="h-px w-16 bg-linear-to-l from-transparent to-saffron/60" />
        </div>
      </div>

      {/* ════════════════════════════════════
          MOBILE LAYOUT  (hidden on lg+)
          Normal scroll: portrait → cards stacked
      ════════════════════════════════════ */}
      <div className="lg:hidden px-6 pb-16">
        <div data-mob="portrait" className="flex justify-center mb-14" style={{ opacity: 0 }}>
          <PortraitBlock priority />
        </div>

        {mainFocusPoints.map((point, i) => (
          <div key={point.id} data-mob="card" style={{ opacity: 0 }}>
            <PhilosophyCard point={point} side={i % 2 === 0 ? 'left' : 'right'} />
          </div>
        ))}

        <div className="mt-12 text-center">
          <a href="/about-swamiji" className="btn-outline-saffron">
            Learn About Swamiji &rarr;
          </a>
        </div>
      </div>

      {/* ════════════════════════════════════
          DESKTOP LAYOUT  (hidden below lg)
          3 flex columns inside the pinned viewport.
          Left: cards 1, 3, 5 (indices 0, 2, 4)
          Middle: Guruji portrait — always visible
          Right: cards 2, 4 (indices 1, 3)
          GSAP reveals each card in sequence on scroll.
      ════════════════════════════════════ */}
      <div className="hidden lg:flex flex-1 min-h-0 items-center max-w-6xl mx-auto w-full px-10 pb-2">

        {/* ── LEFT COLUMN ── */}
        <div className="flex-1 flex flex-col justify-center gap-3 pr-8 min-w-0 overflow-hidden">
          {([0, 2, 4] as const).map((idx) => (
            <div
              key={mainFocusPoints[idx].id}
              ref={(el) => { desktopCardRefs.current[idx] = el }}
              style={{ opacity: 0 }}
            >
              <PhilosophyCard compact point={mainFocusPoints[idx]} side="left" />
            </div>
          ))}
        </div>

        {/* ── MIDDLE: Portrait — stays visible throughout the pin ── */}
        <div
          ref={portraitDesktopRef}
          className="shrink-0"
          style={{ opacity: 0 }}
        >
          <PortraitBlock />
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="flex-1 flex flex-col justify-center gap-3 pl-8 min-w-0">
          {([1, 3] as const).map((idx) => (
            <div
              key={mainFocusPoints[idx].id}
              ref={(el) => { desktopCardRefs.current[idx] = el }}
              style={{ opacity: 0 }}
            >
              <PhilosophyCard compact point={mainFocusPoints[idx]} side="right" />
            </div>
          ))}
        </div>
      </div>

      {/* ── Desktop CTA (below the pinned viewport, after section releases) ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="hidden lg:block shrink-0 text-center pb-5"
      >
        <a href="/about-swamiji" className="btn-outline-saffron">
          Learn About Swamiji &rarr;
        </a>
      </motion.div>
    </section>
  )
}
