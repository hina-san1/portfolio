import { BookOpen, GraduationCap, School } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type Education = {
  degree: string
  school: string
  location: string
  period: string
  status: 'In progress' | 'Completed'
  highlights: string[]
  icon: LucideIcon
}

export const education: Education[] = [
  {
    degree: 'Bachelor of Science in Information Technology',
    school: 'Adamson University',
    location: 'Ermita, Manila',
    period: '2023 – Expected 2027',
    status: 'In progress',
    highlights: [
      'Specializing in Web Development.',
      "Capstone: CivicAlert, built as the team's sole developer.",
      'Full-stack coursework projects, including Coffee Cat.',
    ],
    icon: GraduationCap,
  },
  {
    degree: 'Senior High School – TVL-ICT Strand',
    school: 'Makati High School',
    location: 'Makati City',
    period: '2021 – 2023',
    status: 'Completed',
    highlights: [
      'Technical-Vocational track in Information and Communications Technology.',
      'Work immersion as a Barangay Assistant at Guadalupe Viejo Barangay Hall.',
      'Work immersion as a Clinic Assistant at the Makati High School clinic.',
    ],
    icon: BookOpen,
  },
  {
    degree: 'Elementary Education',
    school: 'Sta. Ana Elementary School',
    location: 'Manila',
    period: '2011 – 2016',
    status: 'Completed',
    highlights: ['Graduated with honors.'],
    icon: School,
  },
]
