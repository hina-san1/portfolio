import { ArrowUpRight, CircleCheck, CirclePlay, Code } from 'lucide-react'
import type { Project } from '../../data/projects.ts'
import { cn } from '../../lib/cn.ts'
import BrowserFrame from './BrowserFrame.tsx'
import ButtonLink from './ButtonLink.tsx'
import SkillChip from './SkillChip.tsx'
import WalkthroughModal from './WalkthroughModal.tsx'
import { useState } from 'react'

type ProjectCardProps = {
  project: Project
  reversed?: boolean
}

function ProjectCard({ project, reversed = false }: ProjectCardProps) {
  const [open, setOpen] = useState(false)

  const {
    title,
    category,
    year,
    badge,
    description,
    features,
    tech,
    domain,
    liveUrl,
    codeUrl,
    screens,
  } = project

  return (
    <article
      className={cn(
        'flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16',
        reversed && 'lg:flex-row-reverse',
      )}
    >
      <div className="min-w-0 lg:flex-1">
        <BrowserFrame domain={domain}>
          {/* Inset outline: the frame's overflow-hidden clips an outer one */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group relative block w-full cursor-pointer focus-visible:-outline-offset-2"
          >
            <img
              src={screens[0].image}
              alt={`${title} home page`}
              width={1600}
              height={761}
              loading="lazy"
              className="h-auto w-full transition duration-300 group-hover:scale-105"
            />
            <span className="absolute right-2 bottom-2 flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs shadow-lg shadow-graphite-950/20 transition group-hover:bg-surface-2 group-active:scale-95 group-active:bg-line md:right-3 md:bottom-3 md:px-4 md:py-2 md:text-sm">
              <CirclePlay aria-hidden="true" className="size-4" />
              <span className="font-semibold">View walkthrough</span>
            </span>
          </button>
        </BrowserFrame>
      </div>

      <div className="flex min-w-0 flex-col gap-5 lg:flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm font-semibold tracking-widest text-label uppercase">
            {category} · {year}
          </p>
          <p className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-ink-muted">
            {badge}
          </p>
        </div>

        <h3 className="text-xl leading-snug font-semibold md:text-2xl">
          {title}
        </h3>
        <p className="max-w-prose text-base leading-relaxed text-ink-muted">
          {description}
        </p>

        <ul className="flex flex-col gap-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <CircleCheck
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-ink-muted"
              />
              {feature}
            </li>
          ))}
        </ul>

        <ul aria-label="Tech stack" className="flex flex-wrap gap-2 md:gap-2.5">
          {tech.map((skill) => (
            <SkillChip key={skill.name} {...skill} />
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
          >
            Live Demo
            <ArrowUpRight aria-hidden="true" className="size-5" />
          </ButtonLink>
          {codeUrl && (
            <ButtonLink
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
            >
              View Code
              <Code aria-hidden="true" className="size-5" />
            </ButtonLink>
          )}
        </div>
      </div>

      {open && (
        <WalkthroughModal project={project} onClose={() => setOpen(false)} />
      )}
    </article>
  )
}

export default ProjectCard
