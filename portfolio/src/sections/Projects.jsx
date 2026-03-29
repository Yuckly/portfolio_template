import { Link } from 'react-router-dom'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <div className="section-inner">
      <p className="section-lead">
        Selected work spanning web apps, APIs, and mobile. Replace these with your own
        projects and links.
      </p>
      <ul className="project-grid">
        {projects.map((p) => (
          <li key={p.id} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <ul className="tag-list">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <Link className="text-link" to={`/projects/${p.id}`}>
              View details →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
