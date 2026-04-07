export const PROVIDERS = [
  {
    id: '1',
    name: 'Dr. Ananya Sharma',
    category: 'Doctor',
    specialization: 'General Physician',
    description:
      'MBBS, MD with 10+ years of experience in general medicine. Known for patient-friendly consultations and thorough diagnosis.',
    rating: 4.8,
    experience: '10+ Years',
    fee: '₹500',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  },
  {
    id: '2',
    name: 'Rahul Verma',
    category: 'Trainer',
    specialization: 'Fitness & Strength',
    description:
      'Certified personal trainer with 8 years of experience. Specializes in weight loss, muscle building, and functional fitness.',
    rating: 4.7,
    experience: '8 Years',
    fee: '₹800',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat'],
  },
  {
    id: '3',
    name: 'Priya Mehta',
    category: 'Consultant',
    specialization: 'Business Strategy',
    description:
      'MBA from IIM with 12 years in business consulting. Specializes in startup strategy, market entry, and growth planning.',
    rating: 4.9,
    experience: '12 Years',
    fee: '₹2000',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    availableDays: ['Tue', 'Thu', 'Fri'],
  },
  {
    id: '4',
    name: 'Dr. Sameer Nair',
    category: 'Doctor',
    specialization: 'Dermatologist',
    description:
      'Expert dermatologist with 7 years in skin care, cosmetic procedures, and treating complex skin conditions.',
    rating: 4.6,
    experience: '7 Years',
    fee: '₹700',
    image: 'https://randomuser.me/api/portraits/men/55.jpg',
    availableDays: ['Mon', 'Tue', 'Thu', 'Sat'],
  },
  {
    id: '5',
    name: 'Neha Kapoor',
    category: 'Trainer',
    specialization: 'Yoga & Wellness',
    description:
      'Certified Yoga instructor and wellness coach with 6 years of experience. Focuses on mindfulness, flexibility, and stress relief.',
    rating: 4.8,
    experience: '6 Years',
    fee: '₹600',
    image: 'https://randomuser.me/api/portraits/women/25.jpg',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sun'],
  },
  {
    id: '6',
    name: 'Arjun Patel',
    category: 'Consultant',
    specialization: 'Legal Advisor',
    description:
      'Senior advocate with 15 years in corporate law, contract drafting, and dispute resolution. Trusted by 200+ clients.',
    rating: 4.7,
    experience: '15 Years',
    fee: '₹1500',
    image: 'https://randomuser.me/api/portraits/men/76.jpg',
    availableDays: ['Tue', 'Wed', 'Thu'],
  },
  {
    id: '7',
    name: 'Dr. Kavita Iyer',
    category: 'Doctor',
    specialization: 'Pediatrician',
    description:
      'Dedicated pediatrician with 9 years focusing on child development, vaccinations, and pediatric care.',
    rating: 4.9,
    experience: '9 Years',
    fee: '₹600',
    image: 'https://randomuser.me/api/portraits/women/55.jpg',
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri'],
  },
  {
    id: '8',
    name: 'Vikram Singh',
    category: 'Trainer',
    specialization: 'Sports & Rehab',
    description:
      'Sports trainer and rehabilitation specialist. Works with athletes and post-surgery patients to regain strength and mobility.',
    rating: 4.5,
    experience: '5 Years',
    fee: '₹900',
    image: 'https://randomuser.me/api/portraits/men/48.jpg',
    availableDays: ['Mon', 'Thu', 'Sat', 'Sun'],
  },
];

/** Available time slots for all providers */
export const TIME_SLOTS = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
];

/** Provider categories for filtering */
export const CATEGORIES = ['Doctor', 'Trainer', 'Consultant'];
