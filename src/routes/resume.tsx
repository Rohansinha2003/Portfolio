import { createFileRoute, Link } from '@tanstack/react-router'
import { site } from '~/data/site'

export const Route = createFileRoute('/resume')({
  head: () => ({ meta: [{ title: `Résumé · ${site.name}` }] }),
  component: Resume,
})

function Resume() {
  return (
    <main className="page">
      <div className="wrap">
        <Link to="/" className="back">← Back to portfolio</Link>
        <h1>Résumé</h1>
        <p>
          Download or preview Rohan Sinha's official engineering résumé below, covering machine learning architectures, models shipped, and technical background.
        </p>
        <div className="row-btns" style={{ marginTop: 24 }}>
          <a className="btn primary" href="/resume.pdf" target="_blank" rel="noreferrer">Open PDF ↗</a>
          <a className="btn" href={`mailto:${site.email}`}>Email me</a>
        </div>

        <div style={{ marginTop: 52 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontSize: 36, textTransform: 'uppercase', marginBottom: 24, letterSpacing: '.02em' }}>
            Work Experience
          </h2>
          <div className="exp-list">
            {site.experiences.map((exp, idx) => (
              <div className="exp-card" key={idx}>
                <div className="exp-header">
                  <div>
                    <div className="exp-company-wrap">
                      <h3 className="exp-role">{exp.role}</h3>
                      <span className="exp-at">@</span>
                      <span className="exp-company">{exp.company}</span>
                      {exp.badge && <span className="exp-badge">{exp.badge}</span>}
                    </div>
                    <div className="exp-period-loc">
                      <span className="exp-period">
                        <span className="pulse-dot" /> {exp.period}
                      </span>
                      {exp.location && <span>· {exp.location}</span>}
                    </div>
                  </div>
                </div>

                <p className="exp-desc">{exp.description}</p>

                <ul className="exp-bullets">
                  {exp.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>

                <div className="chips">
                  {exp.tags.map((t) => (
                    <span className="chip" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
