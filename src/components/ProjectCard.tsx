import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import type { PortfolioProject } from '../data/portfolio'

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const [open, setOpen] = useState(false)

  return <article className="project-card">
    <div className="project-card-heading"><span>PROJECT // {project.number}</span><span>{project.label}</span></div>
    <div className="project-main"><h3>{project.title}</h3><p>{project.description}</p></div>
    <div className="project-bottom"><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <button className="workflow-toggle" type="button" aria-expanded={open} onClick={() => setOpen(!open)}><span>Inspect Workflow</span>{open ? <X/> : <Plus/>}</button>
      {open && <div className="workflow-panel"><p><strong>Workflow:</strong> {project.workflow}</p></div>}
    </div>
  </article>
}
