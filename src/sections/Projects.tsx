import ProjectCard from '../components/ui/ProjectCard.tsx'
import { projects } from '../data/projects.ts'

function Projects() {
  return (
    <section id="projects" className="px-4 py-16 md:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        {/* Header */}
        <div data-aos="fade-up" className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3 text-sm font-semibold tracking-widest text-label uppercase">
              <span aria-hidden="true" className="h-0.5 w-6 bg-charcoal" />
              My projects
            </p>
            <h2 className="text-3xl leading-tight font-bold md:text-4xl lg:text-5xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
            Live, full-stack web apps I've designed and built to solve real
            problems — try them out and explore how they work.
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-16 lg:gap-24">
          {projects.map((project, index) => (
            <div key={project.title} data-aos="fade-up">
              <ProjectCard project={project} reversed={index % 2 === 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
