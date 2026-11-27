import type { CSSProperties } from 'react'
import type { Project } from '~/data/site'

// Visual for a project. Uses `project.image` when set, otherwise renders a
// typographic cover tinted with the project's colour.
export function ProjectCover({
  project,
  index,
  wide = false,
}: {
  project: Project
  index: number
  wide?: boolean
}) {
  if (project.image) {
    return <img className="cover-img" src={project.image} alt={project.title} loading="lazy" />
  }
  return (
    <div className={`cover ${wide ? 'cover-wide' : ''}`} style={{ '--c': project.color } as CSSProperties}>
      <div className="cover-glow" />
      <div className="cover-grain" />
      <div className="cover-top">
        <span>{project.eyebrow}</span>
        <span>{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="cover-bottom">
        <span className="cover-title">{project.title}</span>
        <dl className="cover-stats">
          {project.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
