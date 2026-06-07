'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'

export default function LogoReveal() {
  const [show, setShow] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const raysRef = useRef<HTMLDivElement>(null)
  const ashramNameRef = useRef<HTMLDivElement>(null)
  const shlokaRef = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    // Show only once per session
    if (sessionStorage.getItem('sda-intro-seen')) return
    setShow(true)
  }, [])

  useEffect(() => {
    if (!show || hasAnimated.current) return
    hasAnimated.current = true

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem('sda-intro-seen', '1')
      if (overlayRef.current) overlayRef.current.style.display = 'none'
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('sda-intro-seen', '1')
      },
    })

    // Logo scale up
    tl.fromTo(
      logoRef.current,
      { scale: 0.08, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.8, ease: 'power3.out' },
      0
    )
    // Ashram name fades up
    tl.fromTo(
      ashramNameRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
      1.0
    )
    // Shloka fades in
    tl.fromTo(
      shlokaRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      1.6
    )
    // Hold then slide up
    tl.to(
      overlayRef.current,
      { y: '-100%', duration: 1.0, ease: 'power3.inOut' },
      3.6
    )
    // After slide-up, remove from DOM
    tl.call(() => {
      if (overlayRef.current) overlayRef.current.style.pointerEvents = 'none'
      setTimeout(() => setShow(false), 100)
    })
  }, [show])

  if (!show) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1A0A00] overflow-hidden"
      aria-hidden="true"
    >
      {/* Radial warm glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#E07A2F]/8 blur-[100px]" />
      </div>

      {/* Spinning rays ring (CSS animation) */}
      <div ref={raysRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 spin-slow pointer-events-none">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-px h-36 bg-gradient-to-t from-[#E07A2F]/30 to-transparent origin-bottom"
            style={{
              transform: `rotate(${i * 22.5}deg) translateX(-50%)`,
              transformOrigin: '50% 100%',
            }}
          />
        ))}
      </div>

      {/* Logo */}
      <div ref={logoRef} className="relative z-10 mb-8" style={{ opacity: 0 }}>
        <Image
          src="/logo.png"
          alt="Swami Debananda Ashram"
          width={160}
          height={160}
          className="logo-glow"
          priority
        />
      </div>

      {/* Ashram name */}
      <div ref={ashramNameRef} className="relative z-10 text-center" style={{ opacity: 0 }}>
        <h1 className="font-display text-4xl sm:text-5xl text-[#FAF6EE] tracking-wide mb-2">
          Swami Debananda Ashram
        </h1>
        <p className="text-[#E07A2F]/70 text-sm tracking-[0.25em] uppercase">
          Nandara, West Bengal
        </p>
      </div>

      {/* Sanskrit shloka */}
      <div ref={shlokaRef} className="relative z-10 mt-6 text-center" style={{ opacity: 0 }}>
        <p className="font-display text-2xl text-[#E07A2F]/80 italic">
          सर्वे भवन्तु सुखिनः
        </p>
        <p className="text-[#FAF6EE]/30 text-xs mt-1 tracking-wider">
          May all beings be happy
        </p>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A0A00] to-transparent pointer-events-none" />
    </div>
  )
}
