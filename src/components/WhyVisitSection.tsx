'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { whyVisitPoints } from '@/data/whyVisit'
import { useLanguage } from '@/context/LanguageContext'

export default function WhyVisitSection() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Map scroll progress 0→1 to active item 0→6
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const index = Math.min(
      whyVisitPoints.length - 1,
      Math.floor(v * whyVisitPoints.length)
    )
    setActiveIndex(index)
  })

  const progressWidth = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', '100%']
  )

  return (
    <section
      ref={sectionRef}
      id="why-visit"
      className="bg-[#1A0A00]"
      style={{ height: `${whyVisitPoints.length * 100}vh` }}
    >
      {/* Sticky container */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        {/* Progress bar */}
        <div className="h-px w-full bg-[#FAF6EE]/10">
          <motion.div
            className="h-full bg-[#E07A2F]"
            style={{ width: progressWidth }}
          />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col lg:flex-row relative">
          {/* Left: rotated label */}
          <div className="hidden lg:flex items-center justify-center w-20 shrink-0 border-r border-[#FAF6EE]/10">
            <span
              className="section-label text-[#E07A2F] whitespace-nowrap"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              {t.sectionWhyVisit}
            </span>
          </div>

          {/* Center: animated content */}
          <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 xl:px-24 py-12 relative overflow-hidden">
            {/* Giant background number */}
            <div className="why-visit-number" aria-hidden="true">
              {whyVisitPoints[activeIndex]?.number}
            </div>

            {/* Top label (mobile) */}
            <p className="section-label text-[#E07A2F] mb-8 lg:hidden">
              {t.sectionWhyVisit}
            </p>

            {/* Points */}
            <div className="relative max-w-2xl">
              {whyVisitPoints.map((point, i) => (
                <motion.div
                  key={point.number}
                  initial={false}
                  animate={{
                    opacity: i === activeIndex ? 1 : 0,
                    x: i === activeIndex ? 0 : i < activeIndex ? -80 : 80,
                    position: 'absolute',
                  }}
                  transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                  style={{
                    position: i === activeIndex ? 'relative' : 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    pointerEvents: i === activeIndex ? 'auto' : 'none',
                  }}
                >
                  <div className="mb-4 flex items-center gap-4">
                    <span className="font-display text-6xl lg:text-7xl text-[#E07A2F]/30 leading-none">
                      {point.number}
                    </span>
                    <div className="h-px flex-1 bg-[#E07A2F]/20" />
                  </div>

                  <h3 className="font-display text-3xl lg:text-5xl text-[#FAF6EE] mb-6 leading-tight">
                    {point.title}
                  </h3>

                  <p className="text-[#FAF6EE]/65 text-base lg:text-lg leading-relaxed mb-6 max-w-xl">
                    {point.description}
                  </p>

                  {point.sanskrit && (
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-px bg-[#E07A2F]" />
                      <span className="font-display italic text-[#E07A2F]/70 text-lg">
                        {point.sanskrit}
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: dot navigation */}
          <div className="hidden lg:flex flex-col items-center justify-center w-16 shrink-0 gap-3 border-l border-[#FAF6EE]/10">
            {whyVisitPoints.map((_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all duration-[400ms] ${
                  i === activeIndex
                    ? 'w-2 h-2 bg-[#E07A2F]'
                    : 'w-1.5 h-1.5 bg-[#FAF6EE]/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="px-8 lg:px-24 pb-10 flex items-center justify-between">
          <p className="text-[#FAF6EE]/30 text-xs tracking-widest uppercase">
            {activeIndex + 1} / {whyVisitPoints.length}
          </p>
          <a href="#contact" className="btn-saffron text-xs">
            {t.ctaVisit}
          </a>
        </div>
      </div>
    </section>
  )
}
