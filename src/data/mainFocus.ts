export interface FocusPoint {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  icon: string
}

export const mainFocusPoints: FocusPoint[] = [
  {
    id: 'spiritual',
    number: '01',
    title: 'Spiritual Education',
    subtitle: 'Vedanta • Meditation • Dharmic Living',
    description: "At the heart of the Ashram is the pursuit of self-knowledge. Through systematic study of Vedanta, daily meditation practice, and guided satsangs, seekers from all backgrounds find a structured path to inner awakening. Swami Debananda's approach is non-sectarian and deeply practical — spirituality as a way of life, not a Sunday ritual.",
    icon: 'om',
  },
  {
    id: 'seva',
    number: '02',
    title: 'Seva — Selfless Service',
    subtitle: 'Healthcare • Education • Social Welfare',
    description: 'The Ashram embodies the Vedantic principle that service to humanity is service to the Divine. Nine active mission programs — a school, hospital, eye care, old age home, vocational training, and more — translate spiritual ideals into tangible relief for thousands of lives each year.',
    icon: 'hands',
  },
  {
    id: 'community',
    number: '03',
    title: 'Community & Inclusivity',
    subtitle: 'Open to All • No Barriers • Universal Welcome',
    description: 'The doors of the Ashram have never been closed to any person on the basis of religion, caste, gender, or economic status. We believe the divine spark burns equally in every heart. Programs are designed to be accessible and welcoming — a true community of the spirit.',
    icon: 'community',
  },
  {
    id: 'ecology',
    number: '04',
    title: 'Environmental Stewardship',
    subtitle: 'Organic Farming • Tree Planting • Ecological Balance',
    description: 'The ancient Indian worldview sees the Earth not as a resource to be exploited but as a living mother to be honoured. The Ashram maintains organic vegetable gardens, has planted thousands of trees across the district, and runs environmental awareness programs in local schools.',
    icon: 'leaf',
  },
  {
    id: 'culture',
    number: '05',
    title: 'Preservation of Culture',
    subtitle: 'Bengali Arts • Indian Music • Sacred Traditions',
    description: "Classical Bengali and Sanskrit literature, traditional music, folk arts, and ritual traditions are actively preserved and transmitted at the Ashram. Annual cultural festivals celebrate India's extraordinary heritage, ensuring that the living flame of tradition is passed to the next generation.",
    icon: 'star',
  },
]
