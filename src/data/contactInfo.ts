import { Link, Mail, Phone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type ContactItem = {
  label: string
  value: string
  href: string
  icon: LucideIcon
}

export const contactInfo: ContactItem[] = [
  {
    label: 'Email',
    value: 'raymond.charles.jimenez1@gmail.com',
    href: 'mailto:raymond.charles.jimenez1@gmail.com',
    icon: Mail,
  },
  {
    label: 'Phone',
    value: '+63 961 983 1484',
    href: 'tel:+639619831484',
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/rc-jimenez',
    href: 'https://www.linkedin.com/in/rc-jimenez/',
    icon: Link,
  },
]
