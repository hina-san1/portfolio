import { ArrowUp } from 'lucide-react'
import { navLinks } from '../../data/navLinks.ts'
import { socialLinks } from '../../data/socialLinks.ts'
import { cn } from '../../lib/cn.ts'
import Logo from '../ui/Logo.tsx'

// The global focus outline uses ink, which matches the footer background in light mode
const linkClasses =
  'underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-graphite-50 focus-visible:outline-graphite-50'

function Footer() {
  return (
    <footer className="bg-footer px-4 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <Logo variant="inverse" className="size-10" />
            <div className="flex flex-col">
              <p className="font-semibold text-graphite-50">Raymond Charles</p>
              <p className="text-xs text-graphite-200">Web Developer</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-graphite-100 dark:text-graphite-200">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={linkClasses}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="-mx-2 flex gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="block rounded-full p-2 text-graphite-200 transition hover:text-graphite-50 focus-visible:outline-graphite-50 active:scale-95"
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-graphite-700 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-graphite-200">
            © {new Date().getFullYear()} Raymond Charles Jimenez. All rights
            reserved.
          </p>
          <a
            href="#home"
            className={cn(
              'flex items-center gap-1.5 self-start text-sm font-semibold text-graphite-50',
              linkClasses,
            )}
          >
            Back to top
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
