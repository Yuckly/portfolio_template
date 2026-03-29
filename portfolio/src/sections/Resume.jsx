import { RESUME_PUBLIC_FILE } from '../siteMeta'

const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Riverstone Labs',
    period: '2022 — Present',
    points: [
      'Led frontend for a customer portal used by 40k+ monthly active users.',
      'Introduced design system tokens and cut UI inconsistency bugs by roughly half.',
      'Mentored two junior engineers through their first production releases.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Brightline Analytics',
    period: '2018 — 2022',
    points: [
      'Built ETL pipelines and REST APIs powering internal reporting tools.',
      'Partnered with data science to ship forecasting features on a tight deadline.',
    ],
  },
]

const education = [
  {
    school: 'State Polytechnic University',
    degree: 'B.S. Computer Science',
    year: '2018',
  },
]

const skills = [
  'JavaScript / TypeScript',
  'React',
  'Node.js',
  'SQL',
  'AWS basics',
  'Git / CI',
]

function resumeDownloadUrl() {
  const base = import.meta.env.BASE_URL || '/'
  const path = base.endsWith('/') ? base : `${base}/`
  return `${path}${RESUME_PUBLIC_FILE}`
}

export default function Resume() {
  const href = resumeDownloadUrl()

  return (
    <div className="section-inner resume">
      <p className="section-lead">
        Summary of professional experience and education. Swap in your real resume content
        or link to a PDF below.
      </p>
      <p className="resume-download">
        <a
          className="button-outline"
          href={href}
          download={RESUME_PUBLIC_FILE}
        >
          Download PDF
        </a>
      </p>

      <h3 className="subsection-title">Experience</h3>
      <ul className="timeline">
        {experience.map((job) => (
          <li key={job.company + job.role} className="timeline-item">
            <div className="timeline-header">
              <strong>{job.role}</strong>
              <span className="timeline-meta">
                {job.company} · {job.period}
              </span>
            </div>
            <ul className="bullet-list tight">
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <h3 className="subsection-title">Education</h3>
      <ul className="education-list">
        {education.map((e) => (
          <li key={e.school}>
            <strong>{e.degree}</strong> — {e.school} ({e.year})
          </li>
        ))}
      </ul>

      <h3 className="subsection-title">Skills</h3>
      <ul className="skill-pills">
        {skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  )
}
