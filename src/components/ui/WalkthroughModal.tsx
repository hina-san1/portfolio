import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { Project } from '../../data/projects.ts'
import { cn } from '../../lib/cn.ts'
import BrowserFrame from './BrowserFrame.tsx'

type WalkthroughModalProps = {
  project: Project
  onClose: () => void
}

const navButton =
  'inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-medium transition active:scale-95'

function WalkthroughModal({ project, onClose }: WalkthroughModalProps) {
  const { title, domain, liveUrl, screens } = project
  const [step, setStep] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  const screen = screens[step]
  const isFirst = step === 0
  const isLast = step === screens.length - 1

  useEffect(() => {
    const dialog = dialogRef.current
    // StrictMode runs effects twice, and an open dialog can't be reopened
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  // close() fires onClose and returns focus to the button that opened the modal
  const close = () => dialogRef.current?.close()

  const move = (by: number) =>
    setStep((current) =>
      Math.min(Math.max(current + by, 0), screens.length - 1),
    )

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        // Only the backdrop targets the dialog itself
        if (event.target === event.currentTarget) close()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      }}
      className="m-auto max-h-11/12 w-11/12 max-w-5xl overflow-hidden rounded-3xl bg-surface text-ink shadow-2xl backdrop:bg-graphite-950/60 open:flex open:flex-col"
    >
      <div className="min-h-0 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-line p-4 md:gap-4 md:px-6">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-tile text-graphite-0 md:size-12">
            <BookOpen aria-hidden="true" className="size-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-widest text-label uppercase">
              Walkthrough
            </p>
            <h2
              id={titleId}
              className="text-lg leading-snug font-semibold md:text-xl"
            >
              How {title} works
            </h2>
          </div>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-10 shrink-0 items-center justify-center gap-2 rounded-full bg-surface-2 text-sm font-medium transition hover:bg-line active:scale-95 md:size-auto md:px-4 md:py-2.5"
          >
            {/* Icon-only on small screens; the label stays for screen readers */}
            <span className="sr-only md:not-sr-only">Try it live</span>
            <ArrowUpRight aria-hidden="true" className="size-5 md:size-4" />
          </a>
          <button
            type="button"
            onClick={close}
            aria-label="Close walkthrough"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-2 transition hover:bg-line active:scale-95"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="flex gap-6 p-4 md:p-6">
          {/* Step list */}
          <ol className="hidden w-60 shrink-0 flex-col gap-1 lg:flex">
            {screens.map((item, index) => (
              <li key={item.title}>
                <button
                  type="button"
                  onClick={() => setStep(index)}
                  aria-current={index === step ? 'step' : undefined}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-surface-2',
                    index === step && 'bg-surface-2',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-6 shrink-0 items-center justify-center rounded-full bg-line text-xs font-semibold',
                      index === step && 'bg-primary text-on-primary',
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-medium">{item.title}</span>
                    <span className="text-xs text-ink-muted">{item.role}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          {/* Current step */}
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <BrowserFrame domain={domain}>
              <img
                src={screen.image}
                alt={`${title}: ${screen.title}`}
                width={1600}
                height={761}
                className="h-auto w-full"
              />
            </BrowserFrame>

            <div aria-live="polite" className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-widest text-label uppercase">
                  Step {step + 1} of {screens.length}
                </p>
                <p className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium">
                  {screen.role}
                </p>
              </div>
              <h3 className="text-xl leading-snug font-semibold md:text-2xl">
                {screen.title}
              </h3>
              <p className="max-w-prose text-base leading-relaxed text-ink-muted">
                {screen.caption}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div aria-hidden="true" className="flex items-center gap-1.5">
                {screens.map((item, index) => (
                  <span
                    key={item.title}
                    className={cn(
                      'size-1.5 rounded-full bg-line-strong transition-all',
                      index === step && 'w-5 bg-primary',
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                {/* aria-disabled keeps focus here, so arrow keys keep working */}
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-disabled={isFirst}
                  className={cn(
                    navButton,
                    'border-charcoal text-charcoal hover:bg-surface-2 active:bg-line aria-disabled:pointer-events-none aria-disabled:opacity-40',
                  )}
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => (isLast ? close() : move(1))}
                  className={cn(
                    navButton,
                    'border-transparent bg-primary text-on-primary hover:opacity-90 active:opacity-80',
                  )}
                >
                  {isLast ? 'Done' : 'Next'}
                  {!isLast && (
                    <ArrowRight aria-hidden="true" className="size-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default WalkthroughModal
