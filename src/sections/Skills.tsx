import { skillCategories } from '../data/skills.ts'
import { cn } from '../lib/cn.ts'

function Skills() {
  return (
    <section id="skills" className="px-4 py-16 md:px-8 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="flex flex-col gap-3 lg:shrink-0">
            <p className="flex items-center gap-3 text-sm font-semibold tracking-widest text-label uppercase">
              <span aria-hidden="true" className="h-0.5 w-6 bg-charcoal" />
              My skills
            </p>
            <h2 className="text-3xl leading-tight font-bold md:text-4xl lg:text-5xl">
              Technologies I Work With
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-ink-muted md:text-lg lg:max-w-md">
            The languages, frameworks and tools I use to build full-stack web
            apps — a stack I keep growing with every project.
          </p>
        </div>

        {/* Cards */}
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {skillCategories.map(({ title, description, icon: Icon, skills }) => (
            <li
              key={title}
              className="flex flex-col gap-6 rounded-3xl border border-line bg-surface p-6 shadow-xl shadow-graphite-950/5 md:p-7"
            >
              <div className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-tile text-graphite-0">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="text-lg leading-snug font-semibold md:text-xl">
                    {title}
                  </h3>
                  <p className="text-sm text-ink-muted">{description}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2 md:gap-2.5">
                {skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-2 rounded-full bg-surface-2 px-3.5 py-2 text-sm font-medium"
                  >
                    <img
                      src={skill.logo}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      className={cn(
                        'size-5 object-contain',
                        skill.invertInDark && 'dark:invert',
                      )}
                    />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Skills
