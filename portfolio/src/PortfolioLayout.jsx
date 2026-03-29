import { useState } from 'react'
import Projects from './sections/Projects'
import About from './sections/About'
import Contact from './sections/Contact'
import Resume from './sections/Resume'
import Certificates from './sections/Certificates'
import { COPYRIGHT_HOLDER, SITE_NAME } from './siteMeta'
import './App.css'

const TABS = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'resume', label: 'Resume' },
  { id: 'certificates', label: 'Certificates' },
]

const panels = {
  projects: Projects,
  about: About,
  contact: Contact,
  resume: Resume,
  certificates: Certificates,
}

export default function PortfolioLayout() {
  const [active, setActive] = useState('projects')
  const Panel = panels[active]

  return (
    <div className="portfolio">
      <header className="site-header">
        <div className="brand">
          <h1 className="site-name">{SITE_NAME}</h1>
          <p className="site-tagline">Software engineer · portfolio</p>
        </div>
        <nav className="tab-nav" aria-label="Primary">
          <div role="tablist" className="tab-list">
            {TABS.map((tab) => {
              const selected = active === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`tab ${selected ? 'tab-active' : ''}`}
                  onClick={() => setActive(tab.id)}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </nav>
      </header>

      <main className="site-main">
        <section
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          className="tab-panel"
        >
          <Panel />
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {COPYRIGHT_HOLDER}
        </p>
      </footer>
    </div>
  )
}
