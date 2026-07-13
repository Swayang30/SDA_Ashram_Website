'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import ScrollStack, { ScrollStackItem } from './ScrollStack'
import { branches, type Branch } from '@/data/branches'

// ── Quiet ॐ / sunburst accent reused across cards ──
function OmMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12a4 4 0 004 4m0-8a4 4 0 014 4" strokeLinecap="round" />
      <path d="M12 8v1m0 6v1" strokeLinecap="round" />
    </svg>
  )
}

// ── A single branch card — used in both the stacked scroll mode and the
//    reduced-motion fallback list, so the design stays identical. ──
function BranchCard({ branch, index }: { branch: Branch; index: number }) {
  return (
    <div
      className="card-warm rounded-3xl px-7 py-7 sm:px-10 sm:py-9 flex flex-col min-h-64 sm:min-h-60"
      style={{
        // FULLY OPAQUE warm parchment surface — the front card must completely
        // hide the cards stacked behind it (no translucency, no bleed-through).
        background: '#F0E8D8',
        border: '1px solid rgba(224,122,47,0.18)',
      }}
    >
      {/* Top row: index + om accent */}
      <div className="flex items-center justify-between mb-5">
        <span className="font-display font-light text-saffron/35 leading-none tabular-nums" style={{ fontSize: 'clamp(40px,5vw,56px)' }}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <div
          className="flex items-center justify-center text-saffron shrink-0"
          style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(224,122,47,0.09)' }}
        >
          <OmMark />
        </div>
      </div>

      {/* Branch name */}
      <h3 className="font-display text-charcoal leading-tight mb-2" style={{ fontSize: 'clamp(24px,2.4vw,34px)' }}>
        {branch.name}
      </h3>

      {/* Saffron rule */}
      <div className="h-px w-9 mb-4" style={{ background: '#E07A2F' }} />

      {/* Address */}
      <p className="text-charcoal/60 leading-relaxed text-sm sm:text-[0.95rem] max-w-prose">
        {branch.address}
      </p>

      {/* Meta row pinned to the bottom */}
      <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        {branch.estd && (
          <span
            className="inline-flex items-center text-saffron"
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '0.3rem 0.85rem',
              borderRadius: '9999px',
              background: 'rgba(224,122,47,0.1)',
              border: '1px solid rgba(224,122,47,0.22)',
            }}
          >
            Est. {branch.estd}
          </span>
        )}

        {branch.phone && (
          <a
            href={`tel:${branch.phone.split(',')[0].replace(/\s/g, '')}`}
            className="hover-underline text-sm text-charcoal/70 hover:text-saffron transition-colors"
          >
            {branch.phone}
          </a>
        )}

        {branch.url && (
          <a
            href={branch.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-underline ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-saffron"
          >
            Visit page
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </div>
  )
}

export default function BranchesSection() {
  // Respect prefers-reduced-motion → degrade to a plain scrollable list.
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <section id="branches" className="relative bg-cream overflow-x-clip">
      {/* Warm dot texture — matches the rest of the site */}
      <div className="absolute inset-0 warm-dots opacity-[0.15] pointer-events-none" />

      {/* Ambient top glow */}
      <div
        className="absolute top-0 inset-x-0 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 350px at 50% 0%, rgba(224,122,47,0.06) 0%, transparent 100%)',
        }}
      />

      {/* ════════ HEADER ════════ */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 text-center px-6 pt-24 pb-4"
      >
        <p className="section-label mb-3">Our Presence</p>
        <h2 className="font-display text-5xl lg:text-[52px] text-charcoal leading-tight mb-5">
          Branches of the Ashram
        </h2>
        <p className="text-charcoal/55 max-w-xl mx-auto text-base lg:text-lg leading-relaxed mb-6">
          From the heart of Bengal to homes across India and abroad, the Ashram&apos;s light of seva and wisdom shines on.
        </p>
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
      </motion.div>

      {/* ════════ CARDS ════════ */}
      {reducedMotion ? (
        // Plain, fully accessible stacked list — no pinning, no Lenis.
        <div className="relative z-10 max-w-2xl mx-auto px-6 pb-28 pt-8 flex flex-col gap-8">
          {branches.map((branch, i) => (
            <BranchCard key={branch.name} branch={branch} index={i} />
          ))}
        </div>
      ) : (
        // The stack is driven by the PAGE scroll (no nested scroller, no second
        // smooth-scroll engine). Cards live in normal flow inside the site's
        // content container, so there are no inner scrollbars.
        <div className="relative z-10 mx-auto w-full max-w-3xl px-6 pb-8">
          <ScrollStack
            itemDistance={88}
            itemStackDistance={26}
            stackPosition="20%"
            scaleEndPosition="10%"
            baseScale={0.88}
            itemScale={0.02}
            rotationAmount={0}
            blurAmount={0}
          >
            {branches.map((branch, i) => (
              <ScrollStackItem key={branch.name}>
                <BranchCard branch={branch} index={i} />
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      )}
    </section>
  )
}
