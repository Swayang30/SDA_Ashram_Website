export type Language = 'en' | 'bn' | 'hi'

export interface Translations {
  // Navbar
  navAbout: string
  navMission: string
  navEvents: string
  navWhyVisit: string
  navGallery: string
  navDonate: string
  navContact: string
  navHome: string
  navAboutAshram: string
  navMissionWorks: string

  // Hero
  heroTitle: string
  heroLocation: string
  heroSubtitle: string
  heroScroll: string

  // Sections
  sectionMission: string
  sectionMissionSubtitle: string
  sectionEvents: string
  sectionWhyVisit: string
  sectionMainFocus: string
  sectionFaq: string

  // Events
  pastEvents: string
  presentEvents: string
  upcomingEvents: string
  viewAllEvents: string

  // Footer
  footerTagline: string
  footerQuickLinks: string
  footerContact: string
  footerCopyright: string

  // CTA
  ctaLearnMore: string
  ctaDonate: string
  ctaVisit: string
}

export const translations: Record<Language, Translations> = {
  en: {
    navAbout: 'About Swamiji',
    navMission: 'Mission & Works',
    navEvents: 'Events',
    navWhyVisit: 'Why Visit',
    navGallery: 'Gallery',
    navDonate: 'Donations / Seva',
    navContact: 'Contact Us',
    navHome: 'Home',
    navAboutAshram: 'About the Ashram',
    navMissionWorks: 'Mission & Works',
    heroTitle: 'Swami Debananda Ashram',
    heroLocation: 'Nandara, West Bengal',
    heroSubtitle: 'Where Dharma Lives — A sanctuary of service, wisdom, and grace',
    heroScroll: 'Scroll to enter',
    sectionMission: 'Our Mission',
    sectionMissionSubtitle: 'सेवा परमो धर्मः — Service is the highest dharma',
    sectionEvents: 'Events',
    sectionWhyVisit: 'Why Visit',
    sectionMainFocus: 'The Heart of Our Ashram',
    sectionFaq: 'Frequently Asked Questions',
    pastEvents: 'Past Events',
    presentEvents: 'Happening Now',
    upcomingEvents: 'Upcoming Events',
    viewAllEvents: 'View All Events',
    footerTagline: 'A sanctuary of service, wisdom, and grace in the heart of West Bengal.',
    footerQuickLinks: 'Quick Links',
    footerContact: 'Contact',
    footerCopyright: '© 2025 Swami Debananda Ashram. All Rights Reserved.',
    ctaLearnMore: 'Learn More',
    ctaDonate: 'Support Our Mission',
    ctaVisit: 'Plan Your Visit',
  },
  bn: {
    navAbout: 'স্বামীজি সম্পর্কে',
    navMission: 'মিশন ও কার্যক্রম',
    navEvents: 'অনুষ্ঠান',
    navWhyVisit: 'কেন আসবেন',
    navGallery: 'গ্যালারি',
    navDonate: 'দান / সেবা',
    navContact: 'যোগাযোগ',
    navHome: 'হোম',
    navAboutAshram: 'আশ্রম সম্পর্কে',
    navMissionWorks: 'মিশন ও কার্যক্রম',
    heroTitle: 'স্বামী দেবানন্দ আশ্রম',
    heroLocation: 'নান্দারা, পশ্চিমবঙ্গ',
    heroSubtitle: 'যেখানে ধর্ম বাস করে — সেবা, জ্ঞান ও অনুগ্রহের আশ্রয়',
    heroScroll: 'নিচে স্ক্রোল করুন',
    sectionMission: 'আমাদের মিশন',
    sectionMissionSubtitle: 'সেবা পরমো ধর্মঃ — সেবাই পরম ধর্ম',
    sectionEvents: 'অনুষ্ঠান',
    sectionWhyVisit: 'কেন আসবেন',
    sectionMainFocus: 'আমাদের আশ্রমের প্রাণ',
    sectionFaq: 'সাধারণ প্রশ্নোত্তর',
    pastEvents: 'অতীত অনুষ্ঠান',
    presentEvents: 'এখন চলছে',
    upcomingEvents: 'আসন্ন অনুষ্ঠান',
    viewAllEvents: 'সব অনুষ্ঠান দেখুন',
    footerTagline: 'পশ্চিমবঙ্গের হৃদয়ে সেবা, জ্ঞান ও অনুগ্রহের এক আশ্রয়স্থল।',
    footerQuickLinks: 'দ্রুত লিঙ্ক',
    footerContact: 'যোগাযোগ',
    footerCopyright: '© ২০২৫ স্বামী দেবানন্দ আশ্রম। সর্বস্বত্ব সংরক্ষিত।',
    ctaLearnMore: 'আরও জানুন',
    ctaDonate: 'আমাদের মিশন সমর্থন করুন',
    ctaVisit: 'পরিদর্শনের পরিকল্পনা করুন',
  },
  hi: {
    navAbout: 'स्वामीजी के बारे में',
    navMission: 'मिशन और कार्य',
    navEvents: 'कार्यक्रम',
    navWhyVisit: 'क्यों आएं',
    navGallery: 'गैलरी',
    navDonate: 'दान / सेवा',
    navContact: 'संपर्क करें',
    navHome: 'होम',
    navAboutAshram: 'आश्रम के बारे में',
    navMissionWorks: 'मिशन और कार्य',
    heroTitle: 'स्वामी देवानंद आश्रम',
    heroLocation: 'नन्दारा, पश्चिम बंगाल',
    heroSubtitle: 'जहाँ धर्म निवास करता है — सेवा, ज्ञान और अनुग्रह का आश्रय',
    heroScroll: 'नीचे स्क्रोल करें',
    sectionMission: 'हमारा मिशन',
    sectionMissionSubtitle: 'सेवा परमो धर्मः — सेवा ही परम धर्म है',
    sectionEvents: 'कार्यक्रम',
    sectionWhyVisit: 'क्यों आएं',
    sectionMainFocus: 'हमारे आश्रम का हृदय',
    sectionFaq: 'अक्सर पूछे जाने वाले प्रश्न',
    pastEvents: 'पिछले कार्यक्रम',
    presentEvents: 'अभी चल रहा है',
    upcomingEvents: 'आगामी कार्यक्रम',
    viewAllEvents: 'सभी कार्यक्रम देखें',
    footerTagline: 'पश्चिम बंगाल के हृदय में सेवा, ज्ञान और अनुग्रह का आश्रय।',
    footerQuickLinks: 'त्वरित लिंक',
    footerContact: 'संपर्क',
    footerCopyright: '© 2025 स्वामी देवानंद आश्रम। सर्वाधिकार सुरक्षित।',
    ctaLearnMore: 'और जानें',
    ctaDonate: 'हमारे मिशन का समर्थन करें',
    ctaVisit: 'अपनी यात्रा की योजना बनाएं',
  },
}
