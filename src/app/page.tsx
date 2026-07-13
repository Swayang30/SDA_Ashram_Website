import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import MissionSection from '@/components/MissionSection'
import EventsSection from '@/components/EventsSection'
import WhyVisitSection from '@/components/WhyVisitSection'
import MainFocusSection from '@/components/MainFocusSection'
import BranchesSection from '@/components/BranchesSection'
import FAQSection from '@/components/FAQSection'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Swami Debananda Ashram — Nandara, West Bengal',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MissionSection />
      <EventsSection />
      <WhyVisitSection />
      <MainFocusSection />
      {/* Breathing room between Philosophy and Branches */}
      <div aria-hidden="true" className="h-20 lg:h-28 bg-cream" />
      <BranchesSection />
      <FAQSection />
      <Footer />
    </>
  )
}
