import { Link, useParams } from 'react-router-dom'
import { getProjectById } from '../data/projects'
import { COPYRIGHT_HOLDER, SITE_NAME } from '../siteMeta'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const project = getProjectById(projectId)

  if (!project) {
    return (
      <div className="portfolio project-detail-page">
        <header className="project-detail-header">
          <Link className="back-link" to="/">
            ← Back to portfolio
          </Link>
        </header>
        <main className="site-main">
          <div className="section-inner">
            <h1 className="project-detail-title">Project not found</h1>
            <p className="section-lead">
              There is no project matching “{projectId}”. Check the URL or return to the
              project list.
            </p>
            <p>
              <Link className="text-link" to="/">
                Go to home
              </Link>
            </p>
          </div>
        </main>
      </div>
    )
  }

  const { detail } = project
  const { links } = detail

  return (
    <div className="portfolio project-detail-page">
      <header className="project-detail-header">
        <Link className="back-link" to="/">
          ← Back to portfolio
        </Link>
        <Link className="project-detail-site-name" to="/">
          {SITE_NAME}
        </Link>
      </header>

      <main className="site-main project-detail-main">
        <article className="section-inner project-detail-article">
          <header className="project-detail-hero">
            <h1 className="project-detail-title">{project.title}</h1>
            <p className="project-detail-tagline">{detail.tagline}</p>
          </header>

          <dl className="project-meta">
            <div>
              <dt>Role</dt>
              <dd>{detail.role}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{detail.timeline}</dd>
            </div>
            <div className="project-meta-stack">
              <dt>Stack</dt>
              <dd>
                <ul className="tag-list project-meta-tags">
                  {project.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <section className="project-detail-section">
            <h2>Overview</h2>
            <p>{detail.overview}</p>
          </section>

          <section className="project-detail-section">
            <h2>Problem</h2>
            <p>{detail.problem}</p>
          </section>

          <section className="project-detail-section">
            <h2>Solution</h2>
            <p>{detail.solution}</p>
          </section>

          <section className="project-detail-section">
            <h2>Highlights</h2>
            <ul className="bullet-list">
              {detail.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {(links?.live || links?.repo) && (
            <section className="project-detail-section project-detail-links">
              <h2>Links</h2>
              <ul className="project-external-links">
                {links.live && (
                  <li>
                    <a href={links.live} target="_blank" rel="noreferrer">
                      Live demo
                    </a>
                  </li>
                )}
                {links.repo && (
                  <li>
                    <a href={links.repo} target="_blank" rel="noreferrer">
                      Source / repo
                    </a>
                  </li>
                )}
              </ul>
            </section>
          )}
        </article>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {COPYRIGHT_HOLDER}.{' '}
          <Link to="/">Home</Link>
        </p>
      </footer>
    </div>
  )
}
