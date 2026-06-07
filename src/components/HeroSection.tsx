'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'

export default function HeroSection() {
  const { t } = useLanguage()

  const sectionRef = useRef<HTMLDivElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const darkOverlayRef = useRef<HTMLDivElement>(null)
  const phase1Ref = useRef<HTMLDivElement>(null)
  const phase2Ref = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  // Individual stagger targets inside Phase 1
  const p1OrnamentRef = useRef<HTMLDivElement>(null)
  const p1LocationRef = useRef<HTMLParagraphElement>(null)
  const p1TitleRef = useRef<HTMLHeadingElement>(null)
  const p1DividerRef = useRef<HTMLDivElement>(null)
  const p1SubtitleRef = useRef<HTMLParagraphElement>(null)
  const p1CtaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mounted = true
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let ctx: any

    const init = async () => {
      const { gsap, ScrollTrigger } = await import('@/lib/gsap-init')
      if (!mounted) return

      const prefersReducedMotion =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const staggerTargets = [
        p1OrnamentRef.current,
        p1LocationRef.current,
        p1TitleRef.current,
        p1DividerRef.current,
        p1SubtitleRef.current,
        p1CtaRef.current,
      ]

      ctx = gsap.context(() => {
        if (prefersReducedMotion) {
          gsap.set(staggerTargets, { opacity: 1, y: 0 })
          return
        }

        // ── Entrance: staggered reveal of Phase 1 elements ──
        // Elements begin with opacity:0 in JSX; GSAP animates them in.
        gsap.fromTo(
          staggerTargets,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.11,
            duration: 0.9,
            delay: 0.25,
            ease: 'power3.out',
          }
        )

        // Scroll indicator vanishes on first scroll (separate, non-pinned ST)
        gsap.to(scrollIndicatorRef.current, {
          opacity: 0,
          scrollTrigger: { start: 'top top', end: '+=160', scrub: true },
        })

        // ── Pinned scroll timeline ──
        // Total scroll distance: 120% of viewport height
        // Progress 0-0.40 : Phase 1 fades out
        // Progress 0.12-0.65: dark overlay deepens
        // Progress 0.52-0.85: Phase 2 fades in
        // — No overlap between Phase 1 (done at 0.40) and Phase 2 (starts at 0.52)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=120%',
            scrub: 1.3,
            pin: true,
            anticipatePin: 1,
          },
        })

        // Image: gentle parallax scale throughout (1.0 → 1.1, not 2.8)
        tl.to(imageWrapRef.current, { scale: 1.1, ease: 'none', duration: 1 }, 0)

        // Phase 1 wrapper: fades out + drifts up
        tl.to(phase1Ref.current, { opacity: 0, y: -24, ease: 'none', duration: 0.4 }, 0)

        // Dark overlay: deepens as Phase 1 leaves
        tl.to(darkOverlayRef.current, { opacity: 0.76, ease: 'none', duration: 0.53 }, 0.12)

        // Phase 2: fades in after Phase 1 is fully gone
        tl.fromTo(
          phase2Ref.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, ease: 'none', duration: 0.33 },
          0.52
        )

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
    <div ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-saffron-dark">

      {/* ── IMAGE (only this element scales) ── */}
      <div ref={imageWrapRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/hero-ashram.jpg"
          alt="Swami Debananda Ashram gate, Nandara, West Bengal"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* ── STATIC GRADIENT OVERLAYS (outside imageWrap so they don't scale) ── */}
      <div className="absolute inset-0 pointer-events-none bg-linear-to-b from-saffron-dark/35 via-transparent to-saffron-dark/88" />
      <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-saffron-dark/18 via-transparent to-saffron-dark/18" />

      {/* ── DARK OVERLAY (deepens during scroll, starts invisible) ── */}
      <div
        ref={darkOverlayRef}
        className="absolute inset-0 bg-saffron-dark pointer-events-none"
        style={{ opacity: 0 }}
      />

      {/* ── GRAIN TEXTURE ── */}
      <div
        className="absolute inset-0 pointer-events-none z-1"
        style={{
          opacity: 0.045,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* ════════════════════════════════════
          PHASE 1 — INITIAL HERO CONTENT
          Staggered entrance via GSAP.
          Scroll-fades out in first 40% of pin.
      ════════════════════════════════════ */}
      <div
        ref={phase1Ref}
        className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-6"
      >
        {/* Mandala ornament */}
        <div ref={p1OrnamentRef} className="mb-6" style={{ opacity: 0 }}>
          <svg
            width="54"
            height="54"
            viewBox="0 0 54 54"
            fill="none"
            className="mx-auto"
            style={{ opacity: 0.62 }}
            aria-hidden="true"
          >
            <circle cx="27" cy="27" r="23" stroke="#E07A2F" strokeWidth="0.6" />
            <circle cx="27" cy="27" r="15" stroke="#E07A2F" strokeWidth="0.6" />
            <circle cx="27" cy="27" r="6"  stroke="#E07A2F" strokeWidth="0.6" />
            <circle cx="27" cy="27" r="2"  fill="#E07A2F"   fillOpacity="0.55" />
            {[0, 45, 90, 135].map((deg) => (
              <line
                key={deg}
                x1="27" y1="4" x2="27" y2="50"
                stroke="#E07A2F" strokeWidth="0.45" strokeOpacity="0.45"
                transform={`rotate(${deg} 27 27)`}
              />
            ))}
          </svg>
        </div>

        {/* Location label */}
        <p
          ref={p1LocationRef}
          className="section-label text-saffron/70 mb-5 tracking-[0.35em]"
          style={{ opacity: 0 }}
        >
          {t.heroLocation}
        </p>

        {/* Main title */}
        <h1
          ref={p1TitleRef}
          className="font-display text-[clamp(40px,8vw,90px)] text-cream leading-[1.04] mb-5 max-w-4xl"
          style={{ opacity: 0, textShadow: '0 2px 52px rgba(26,10,0,0.9)' }}
        >
          {t.heroTitle}
        </h1>

        {/* Ornate rule */}
        <div
          ref={p1DividerRef}
          className="flex items-center gap-3 mb-6 w-full max-w-70 mx-auto"
          style={{ opacity: 0 }}
        >
          <div className="h-px flex-1 bg-linear-to-r from-transparent to-saffron/45" />
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <polygon
              points="6,1 7.5,4.5 11,4.5 8.5,7 9.5,11 6,9 2.5,11 3.5,7 1,4.5 4.5,4.5"
              fill="#E07A2F"
              fillOpacity="0.5"
            />
          </svg>
          <div className="h-px flex-1 bg-linear-to-l from-transparent to-saffron/45" />
        </div>

        {/* Subtitle */}
        <p
          ref={p1SubtitleRef}
          className="font-display italic text-cream/62 text-[clamp(16px,2vw,21px)] max-w-xl leading-relaxed mb-10"
          style={{ opacity: 0, textShadow: '0 1px 22px rgba(26,10,0,0.72)' }}
        >
          {t.heroSubtitle}
        </p>

        {/* CTAs */}
        <div
          ref={p1CtaRef}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          style={{ opacity: 0 }}
        >
          <a href="#mission" className="btn-saffron">
            Explore Our Mission
          </a>
          <a
            href="/about-swamiji"
            className="inline-flex items-center justify-center px-8 py-2.75 border border-cream/30 text-cream/80 text-xs font-medium tracking-widest uppercase transition-all duration-200 hover:border-cream/55 hover:bg-cream/[0.07]"
          >
            About Swamiji
          </a>
        </div>
      </div>

      {/* ════════════════════════════════════
          PHASE 2 — SANCTUARY REVEAL
          Starts invisible. Fades in from progress 0.52.
          pointer-events-none: user is mid-scroll when this appears.
      ════════════════════════════════════ */}
      <div
        ref={phase2Ref}
        className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-6 pointer-events-none"
        style={{ opacity: 0 }}
      >
        <div className="max-w-2xl w-full">
          {/* OM symbol */}
          <div
            className="font-display text-saffron/42 leading-none mb-6 select-none"
            style={{ fontSize: 'clamp(48px,7vw,72px)' }}
            aria-hidden="true"
          >
            ॐ
          </div>

          {/* Sanskrit divider */}
          <div className="flex items-center gap-4 max-w-75 mx-auto mb-8">
            <div className="h-px flex-1 bg-linear-to-r from-transparent to-saffron/32" />
            <span className="text-saffron/44 text-[9px] tracking-[0.28em] uppercase font-medium whitespace-nowrap">
              Dharma · Seva · Gyan
            </span>
            <div className="h-px flex-1 bg-linear-to-l from-transparent to-saffron/32" />
          </div>

          {/* Sacred quote */}
          <blockquote
            className="font-display italic text-cream leading-snug mb-7"
            style={{
              fontSize: 'clamp(24px,3.8vw,46px)',
              textShadow: '0 2px 32px rgba(26,10,0,0.95)',
            }}
          >
            A living sanctuary where the sacred flame of seva has burned for generations.
          </blockquote>

          {/* Sanskrit text */}
          <p
            className="font-display text-saffron/58 mb-1.5"
            style={{ fontSize: 'clamp(18px,2.2vw,26px)' }}
          >
            अग्निर्देवो महाशक्तिः
          </p>
          <p className="text-cream/28 text-[9px] tracking-[0.28em] uppercase">
            Agni is the divine great power
          </p>
        </div>
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-cream/38 text-[10px] tracking-[0.25em] uppercase">
          {t.heroScroll}
        </span>
        <div className="scroll-indicator">
          <svg
            className="w-4 h-4 text-saffron"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* ── BOTTOM FADE TO PAGE ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-cream to-transparent z-5 pointer-events-none" />
    </div>
  )
}
