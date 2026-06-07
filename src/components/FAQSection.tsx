'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { faqs } from '@/data/faq'
import { useLanguage } from '@/context/LanguageContext'

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null)
  const { t } = useLanguage()

  const toggle = (id: string) => setOpenId(prev => prev === id ? null : id)

  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#F0E8D8]">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">FAQ</p>
          <h2 className="font-display text-4xl lg:text-5xl text-[#2C2C2C] mb-4">
            {t.sectionFaq}
          </h2>
          <div className="sacred-divider max-w-xs mx-auto">
            <span className="text-[#E07A2F] text-sm">॥ प्रश्नोत्तर ॥</span>
          </div>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openId === faq.id

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                data-open={isOpen}
                className="faq-item bg-[#FAF6EE] rounded-sm overflow-hidden card-warm transition-all duration-300"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <span className="font-display text-lg text-[#2C2C2C] group-hover:text-[#E07A2F] transition-colors duration-200">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="shrink-0 text-[#E07A2F]"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="px-6 pb-6">
                        <div className="h-px bg-[#E07A2F]/20 mb-4" />
                        <p className="text-[#2C2C2C]/70 leading-relaxed text-sm lg:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 text-center"
        >
          <p className="text-[#2C2C2C]/60 text-sm mb-6">
            Still have questions? We&apos;d love to hear from you.
          </p>
          <a href="#contact" className="btn-saffron">
            Contact the Ashram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
