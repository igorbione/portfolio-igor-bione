import { FadeInSection } from '../common/FadeInSection'
import { ProjectCard } from './ProjectCard'

interface ProjectCategoryProps {
  title: string
  projects: {
    id: string
    title: string
    description: string
    tags: string[]
    repoUrl: string
  }[]
}

export function ProjectCategory({ title, projects }: ProjectCategoryProps) {
  return (
    <FadeInSection>
      <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </FadeInSection>
  )
}
