const certs = [
  {
    name: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    year: '2024',
  },
  {
    name: 'Professional Scrum Master I (PSM I)',
    issuer: 'Scrum.org',
    year: '2023',
  },
  {
    name: 'Meta Front-End Developer Certificate',
    issuer: 'Coursera / Meta',
    year: '2022',
  },
]

export default function Certificates() {
  return (
    <div className="section-inner">
      <p className="section-lead">
        Professional certifications and structured learning programs. Add verification links
        or badges when you have them.
      </p>
      <ul className="cert-list">
        {certs.map((c) => (
          <li key={c.name} className="cert-card">
            <h3>{c.name}</h3>
            <p className="cert-meta">
              {c.issuer} · {c.year}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
