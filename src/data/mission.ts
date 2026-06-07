export interface Mission {
  slug: string
  title: string
  shortTitle: string
  description: string
  fullDescription: string
  image: string
  color: string
  stats?: { label: string; value: string }[]
}

export const missions: Mission[] = [
  {
    slug: 'school',
    title: 'Ashram School',
    shortTitle: 'School',
    description: 'Free education for underprivileged children — nurturing minds, shaping futures through the light of knowledge.',
    fullDescription: 'The Ashram School provides free, quality education to children from economically disadvantaged families in and around Nandara. With dedicated teachers, modern learning tools, and a curriculum that blends academic excellence with moral education, the school nurtures well-rounded individuals who can contribute meaningfully to society.',
    image: 'https://placehold.co/800x600/E07A2F/FAF6EE?text=Ashram+School',
    color: '#E07A2F',
    stats: [{ label: 'Students Enrolled', value: '350+' }, { label: 'Years Running', value: '12' }],
  },
  {
    slug: 'eye-day-care',
    title: 'Eye Day Care',
    shortTitle: 'Eye Care',
    description: 'Free eye check-up and treatment camps bringing clarity of vision to those who cannot afford it.',
    fullDescription: 'The Eye Day Care program organises periodic camps offering free eye examinations, spectacles, and cataract surgeries to rural patients who otherwise cannot access eye care. Hundreds of patients have had their vision restored through this initiative.',
    image: 'https://placehold.co/800x600/C85A10/FAF6EE?text=Eye+Day+Care',
    color: '#C85A10',
    stats: [{ label: 'Patients Treated', value: '2,000+' }, { label: 'Camps Held', value: '45' }],
  },
  {
    slug: 'briddhashram',
    title: 'Briddhashram',
    shortTitle: 'Briddhashram',
    description: 'Care and shelter for the elderly — honouring those who have given so much, ensuring dignity in their twilight years.',
    fullDescription: 'The Briddhashram (old age home) provides a loving, safe, and dignified environment for elderly individuals who have been abandoned or who have no family support. Residents receive nutritious meals, healthcare, and the warmth of a family community.',
    image: 'https://placehold.co/800x600/8B4513/FAF6EE?text=Briddhashram',
    color: '#8B4513',
    stats: [{ label: 'Residents', value: '40+' }, { label: 'Care Staff', value: '15' }],
  },
  {
    slug: 'shibon-shilpo',
    title: 'Shibon Shilpo',
    shortTitle: 'Shibon Shilpo',
    description: 'Vocational training and skill development empowering youth and women towards financial independence.',
    fullDescription: 'Shibon Shilpo offers vocational training in tailoring, handicrafts, computer literacy, and other marketable skills. Women and youth from underprivileged backgrounds gain the tools to become self-reliant and contribute to their households.',
    image: 'https://placehold.co/800x600/D2691E/FAF6EE?text=Shibon+Shilpo',
    color: '#D2691E',
    stats: [{ label: 'Trainees', value: '500+' }, { label: 'Skills Offered', value: '8' }],
  },
  {
    slug: 'hospital',
    title: 'Hospital',
    shortTitle: 'Hospital',
    description: 'Affordable, compassionate healthcare for rural communities — treating the body with the same care as the soul.',
    fullDescription: 'The Ashram hospital provides subsidised and often free medical consultations, diagnostics, and treatments to residents of surrounding villages. Specialist doctors visit regularly, and the hospital is equipped with essential modern medical facilities.',
    image: 'https://placehold.co/800x600/A0522D/FAF6EE?text=Hospital',
    color: '#A0522D',
    stats: [{ label: 'Patients Monthly', value: '600+' }, { label: 'Specialist Doctors', value: '12' }],
  },
  {
    slug: 'sathe-achi',
    title: 'Sathe Achi',
    shortTitle: 'Sathe Achi',
    description: "\"Standing Together\" — community support and social welfare for those facing life's most difficult moments.",
    fullDescription: 'Sathe Achi is a community support initiative that stands beside individuals and families during crises — natural disasters, financial hardship, health emergencies, and social challenges. Volunteers and resources are mobilised to provide immediate and sustained assistance.',
    image: 'https://placehold.co/800x600/CD853F/FAF6EE?text=Sathe+Achi',
    color: '#CD853F',
    stats: [{ label: 'Families Helped', value: '1,200+' }, { label: 'Volunteers', value: '80' }],
  },
  {
    slug: 'pashe-achi',
    title: 'Pashe Achi',
    shortTitle: 'Pashe Achi',
    description: '"Beside You" — a promise of presence and support for the marginalised and vulnerable.',
    fullDescription: 'Pashe Achi extends support to marginalised individuals — differently-abled persons, single mothers, and others who face social exclusion. The program provides material assistance, counselling, legal aid, and social reintegration support.',
    image: 'https://placehold.co/800x600/B8860B/FAF6EE?text=Pashe+Achi',
    color: '#B8860B',
    stats: [{ label: 'Lives Touched', value: '900+' }, { label: 'Programs', value: '6' }],
  },
  {
    slug: 'medical-camp',
    title: 'Medical Camp',
    shortTitle: 'Medical Camp',
    description: 'Free medical services reaching the most remote villages — bringing healthcare directly to the doorstep.',
    fullDescription: 'The Ashram organises regular free medical camps in remote villages lacking healthcare access. Teams of doctors and paramedics visit these areas providing consultations, medicines, and health education. The camps address chronic diseases, maternal health, and child nutrition.',
    image: 'https://placehold.co/800x600/DAA520/1A0A00?text=Medical+Camp',
    color: '#DAA520',
    stats: [{ label: 'Villages Covered', value: '35+' }, { label: 'Annual Camps', value: '24' }],
  },
  {
    slug: 'blood-donation',
    title: 'Blood Donation Camp',
    shortTitle: 'Blood Donation',
    description: 'Regular blood donation drives — because sometimes the greatest seva is giving a part of yourself.',
    fullDescription: 'The Ashram coordinates regular blood donation camps in collaboration with local hospitals. Thousands of units of blood have been collected over the years, saving countless lives in emergency situations across the region.',
    image: 'https://placehold.co/800x600/E07A2F/FAF6EE?text=Blood+Donation',
    color: '#E07A2F',
    stats: [{ label: 'Units Donated', value: '5,000+' }, { label: 'Camps Annually', value: '8' }],
  },
]
