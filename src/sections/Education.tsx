import { CircleCheck, MapPin } from 'lucide-react'
import { education } from '../data/education.ts'
import { cn } from '../lib/cn.ts'

function Education() {
  return (
    <section id="education" className="px-4 py-16 md:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        {/* Header */}
        <div data-aos="fade-up" className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3 text-sm font-semibold tracking-widest text-label uppercase">
              <span aria-hidden="true" className="h-0.5 w-6 bg-charcoal" />
              My education
            </p>
            <h2 className="text-3xl leading-tight font-bold md:text-4xl lg:text-5xl">
              Where I've Been Learning
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
            From my early education through my degree in Information Technology,
            every stage shaped the foundation and discipline behind my skills
            today.
          </p>
        </div>

        {/* Timeline */}
        <ol className="flex flex-col gap-6">
          {education.map(
            ({
              degree,
              school,
              location,
              period,
              status,
              highlights,
              icon: Icon,
            }) => (
              <li
                key={degree}
                data-aos="fade-up"
                className="group relative pl-8 md:pl-12"
              >
                {/* Connector runs from this dot to the next one (top-6 + gap-6) */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -bottom-12 left-2 w-0.5 -translate-x-1/2 bg-line group-last:hidden"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-6 left-0 size-4 rounded-full border-2 border-line-strong bg-bg',
                    status === 'In progress' &&
                      'bg-charcoal ring-2 ring-bg ring-inset',
                  )}
                />

                <article className="flex flex-col gap-6 rounded-3xl bg-surface-2 p-6 md:p-8 lg:flex-row lg:gap-12">
                  <div className="flex flex-col gap-4 md:flex-row lg:flex-1">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-tile text-graphite-0">
                      <Icon size={24} aria-hidden="true" />
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="text-xs font-semibold tracking-widest text-label uppercase">
                          {period}
                        </p>
                        <p className="flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-muted">
                          {status === 'In progress' && (
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-current"
                            />
                          )}
                          {status}
                        </p>
                      </div>

                      <h3 className="text-xl leading-snug font-semibold md:text-2xl">
                        {degree}
                      </h3>

                      <p className="flex items-center gap-2 text-sm text-ink-muted">
                        <MapPin
                          aria-hidden="true"
                          className="size-4 shrink-0"
                        />
                        {school} · {location}
                      </p>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-3 lg:flex-1">
                    {highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm leading-relaxed"
                      >
                        <CircleCheck
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-ink-muted"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  )
}

export default Education
