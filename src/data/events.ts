export interface Event {
  id: string
  title: string
  date: string
  endDate?: string
  description: string
  image: string
  type: 'past' | 'present' | 'upcoming'
  category: string
}

export const events: Event[] = [
  // Past events (last 30 days)
  {
    id: 'e1',
    title: 'Hanuman Jayanti Mahotsav',
    date: '2026-05-10',
    description: 'A grand celebration of Hanuman Jayanti with sunrise abhishek, Hanuman Chalisa recitations, and prasad distribution to over 2,000 devotees.',
    image: 'https://placehold.co/600x400/E07A2F/FAF6EE?text=Hanuman+Jayanti',
    type: 'past',
    category: 'Spiritual',
  },
  {
    id: 'e2',
    title: 'Free Medical Camp — Raniganj Village',
    date: '2026-05-15',
    description: 'A free medical camp at Raniganj village serving over 300 patients with consultations, medicines, and health screenings.',
    image: 'https://placehold.co/600x400/C85A10/FAF6EE?text=Medical+Camp',
    type: 'past',
    category: 'Healthcare',
  },
  {
    id: 'e3',
    title: 'Annual Blood Donation Drive',
    date: '2026-05-22',
    description: '78 units of blood collected in our annual drive in partnership with Midnapore Medical College.',
    image: 'https://placehold.co/600x400/8B4513/FAF6EE?text=Blood+Donation',
    type: 'past',
    category: 'Social Service',
  },
  {
    id: 'e4',
    title: 'Gita Jayanti Satsang',
    date: '2026-05-28',
    description: 'Evening satsang and Gita recitation with discourse by Swami Debananda on the relevance of Bhagavad Gita in modern life.',
    image: 'https://placehold.co/600x400/D2691E/FAF6EE?text=Gita+Satsang',
    type: 'past',
    category: 'Spiritual',
  },
  // Present event
  {
    id: 'e5',
    title: 'Ashram Mahotsav 2026',
    date: '2026-06-01',
    endDate: '2026-06-15',
    description: 'Our annual Ashram Mahotsav is underway — a fortnight of spiritual programmes, cultural performances, seva activities, and community gathering. Join us for evening aartis, discourses, bhajan sessions, and our annual seva fair showcasing all nine mission pillars.',
    image: 'https://placehold.co/600x400/E07A2F/1A0A00?text=Ashram+Mahotsav',
    type: 'present',
    category: 'Annual Festival',
  },
  // Upcoming events
  {
    id: 'e6',
    title: 'Guru Purnima Celebration',
    date: '2026-07-10',
    description: 'The most sacred day at the Ashram — Guru Purnima. Special puja, guru-vandana, and a public discourse on the Guru-Shishya tradition.',
    image: 'https://placehold.co/600x400/C85A10/FAF6EE?text=Guru+Purnima',
    type: 'upcoming',
    category: 'Spiritual',
  },
  {
    id: 'e7',
    title: 'Monsoon Yoga & Wellness Retreat',
    date: '2026-07-18',
    endDate: '2026-07-22',
    description: 'A 5-day immersive yoga and wellness retreat set amidst the monsoon greenery of the Ashram grounds. Includes asana, pranayama, meditation, and Ayurvedic diet sessions.',
    image: 'https://placehold.co/600x400/8B4513/FAF6EE?text=Yoga+Retreat',
    type: 'upcoming',
    category: 'Wellness',
  },
  {
    id: 'e8',
    title: 'Eye Care Camp — Paschim Medinipur',
    date: '2026-08-02',
    description: 'Free eye examination and treatment camp for residents of Paschim Medinipur district. Register in advance at the Ashram office.',
    image: 'https://placehold.co/600x400/D2691E/FAF6EE?text=Eye+Care+Camp',
    type: 'upcoming',
    category: 'Healthcare',
  },
  {
    id: 'e9',
    title: 'Independence Day Seva Yatra',
    date: '2026-08-15',
    description: 'A day of national pride and selfless service — tree plantation, village cleaning, and free meal distribution across five villages.',
    image: 'https://placehold.co/600x400/A0522D/FAF6EE?text=Seva+Yatra',
    type: 'upcoming',
    category: 'Social Service',
  },
  {
    id: 'e10',
    title: 'Janmashtami Celebration',
    date: '2026-08-22',
    description: 'Midnight celebration of Lord Krishna\'s birth with ras-leela, kirtan, and prasad. The Ashram grounds are illuminated with traditional diyas and decorations.',
    image: 'https://placehold.co/600x400/CD853F/FAF6EE?text=Janmashtami',
    type: 'upcoming',
    category: 'Spiritual',
  },
]

export const getEventsByType = (type: Event['type']) => events.filter(e => e.type === type)

export const getEventDates = (): string[] => events.map(e => e.date)
