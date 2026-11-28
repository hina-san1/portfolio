import type { ComponentProps, ComponentType } from 'react'
import {
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
} from '../components/ui/BrandIcons.tsx'

type SocialLink = {
  label: string
  href: string
  icon: ComponentType<ComponentProps<'svg'>>
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/hina-san1', icon: GitHubIcon },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rc-jimenez/',
    icon: LinkedInIcon,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1ACEaKcp3J/?mibextid=wwXIfr',
    icon: FacebookIcon,
  },
]
