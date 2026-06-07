'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import type { Language } from '@/lib/i18n'

const missionItems = [
  { label: 'School', href: '/mission/school' },
  { label: 'Eye Day Care', href: '/mission/eye-day-care' },
  { label: 'Briddhashram', href: '/mission/briddhashram' },
  { label: 'Shibon Shilpo', href: '/mission/shibon-shilpo' },
  { label: 'Hospital', href: '/mission/hospital' },
  { label: 'Sathe Achi', href: '/mission/sathe-achi' },
  { label: 'Pashe Achi', href: '/mission/pashe-achi' },
  { label: 'Medical Camp', href: '/mission/medical-camp' },
  { label: 'Blood Donation Camp', href: '/mission/blood-donation' },
]

const menuLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Swamiji', href: '/about-swamiji' },
  { label: 'About the Ashram', href: '/#about' },
  { label: 'Events', href: '/#events' },
  { label: 'Why Visit', href: '/#why-visit' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Donations / Seva', href: '/#donate' },
  { label: 'Contact Us', href: '/#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [missionOpen, setMissionOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const cycleLanguage = () => {
    const langs: Language[] = ['en', 'bn', 'hi']
    const idx = langs.indexOf(language)
    setLanguage(langs[(idx + 1) % langs.length])
  }

  const languageLabels: Record<Language, string> = { en: 'EN', bn: 'বাং', hi: 'हि' }

  return (
    <>
      {/* Main navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-[400ms] ${
          scrolled
            ? 'bg-[rgba(250,246,238,0.95)] backdrop-blur-md border-b border-[#E07A2F]/15 shadow-[0_2px_20px_rgba(44,28,10,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="Swami Debananda Ashram — Home">
            <Image
              src="/logo.png"
              alt="Swami Debananda Ashram Logo"
              width={48}
              height={48}
              className={`transition-all duration-300 ${scrolled ? '' : 'logo-glow'}`}
              priority
            />
            <span className={`font-display text-lg hidden sm:block transition-colors duration-300 ${scrolled ? 'text-[#2C2C2C]' : 'text-[#FAF6EE]'}`}>
              Swami Debananda Ashram
            </span>
          </Link>

          {/* Right side desktop */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/about-swamiji"
              className={`text-sm hover-underline transition-colors duration-200 ${scrolled ? 'text-[#2C2C2C]' : 'text-[#FAF6EE]'}`}
            >
              {t.navAbout}
            </Link>

            {/* Language toggle */}
            <button
              onClick={cycleLanguage}
              aria-label={`Switch language — currently ${language.toUpperCase()}`}
              className={`text-xs font-semibold border px-3 py-1.5 rounded-full transition-all duration-200 ${
                scrolled
                  ? 'border-[#E07A2F]/40 text-[#E07A2F] hover:bg-[#E07A2F] hover:text-[#FAF6EE]'
                  : 'border-[#FAF6EE]/40 text-[#FAF6EE] hover:bg-[#FAF6EE]/10'
              }`}
            >
              {languageLabels[language]}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              className={`flex flex-col gap-1.5 p-2 group ${scrolled ? 'text-[#2C2C2C]' : 'text-[#FAF6EE]'}`}
            >
              <span className="w-5 h-px bg-current transition-all duration-200 group-hover:w-6" />
              <span className="w-6 h-px bg-current" />
              <span className="w-4 h-px bg-current transition-all duration-200 group-hover:w-6" />
            </button>
          </div>

          {/* Mobile: hamburger only */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={cycleLanguage}
              className={`text-xs font-semibold border px-2.5 py-1 rounded-full transition-all duration-200 ${
                scrolled
                  ? 'border-[#E07A2F]/40 text-[#E07A2F]'
                  : 'border-[#FAF6EE]/40 text-[#FAF6EE]'
              }`}
            >
              {languageLabels[language]}
            </button>
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              className={scrolled ? 'text-[#2C2C2C]' : 'text-[#FAF6EE]'}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen overlay menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-[60] bg-[#FAF6EE] overflow-y-auto"
          >
            {/* Faint mandala background */}
            <div className="absolute inset-0 mandala-bg pointer-events-none" />

            {/* Close button */}
            <div className="flex justify-between items-center px-6 py-6 relative z-10">
              <Link href="/" onClick={() => setIsOpen(false)}>
                <Image src="/logo.png" alt="Swami Debananda Ashram" width={44} height={44} />
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 flex items-center justify-center text-[#2C2C2C] hover:text-[#E07A2F] transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Nav links */}
            <div className="px-8 py-8 relative z-10">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
                }}
                className="space-y-1"
              >
                {menuLinks.map((link) => (
                  <motion.li
                    key={link.label}
                    variants={{
                      hidden: { opacity: 0, x: 40 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } },
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block font-display text-4xl sm:text-5xl text-[#2C2C2C] hover:text-[#E07A2F] transition-colors duration-200 py-2"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}

                {/* Mission accordion */}
                <motion.li
                  variants={{
                    hidden: { opacity: 0, x: 40 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } },
                  }}
                >
                  <button
                    onClick={() => setMissionOpen(v => !v)}
                    className="flex items-center gap-3 font-display text-4xl sm:text-5xl text-[#2C2C2C] hover:text-[#E07A2F] transition-colors duration-200 py-2 w-full"
                  >
                    Mission &amp; Works
                    <motion.span animate={{ rotate: missionOpen ? 90 : 0 }} className="text-[#E07A2F] text-3xl">
                      →
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {missionOpen && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ overflow: 'hidden' }}
                        className="pl-6 space-y-1 mb-2"
                      >
                        {missionItems.map(item => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              className="block text-lg text-[#2C2C2C]/60 hover:text-[#E07A2F] transition-colors py-1"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.li>
              </motion.ul>

              {/* Bottom decoration */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-16 pt-8 border-t border-[#E07A2F]/20 flex items-center gap-4"
              >
                <Image src="/logo.png" alt="" width={36} height={36} className="opacity-30" />
                <p className="text-sm text-[#2C2C2C]/40 font-display italic">
                  ॐ तत् त्वम् असि
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
