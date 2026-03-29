export default function Contact() {
  return (
    <div className="section-inner">
      <p className="section-lead">
        Open to consulting and full-time roles. Prefer async first; I typically reply within
        two business days.
      </p>
      <dl className="contact-list">
        <div>
          <dt>Email</dt>
          <dd>
            <a href="mailto:firstname.lastname@example.com">firstname.lastname@example.com</a>
          </dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>San Francisco Bay Area (hybrid / remote)</dd>
        </div>
        <div>
          <dt>Links</dt>
          <dd className="contact-links">
            <a href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </dd>
        </div>
      </dl>
    </div>
  )
}
