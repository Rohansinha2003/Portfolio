import { createFileRoute, Link } from '@tanstack/react-router'
import { site } from '~/data/site'
import { ExperienceList } from '~/components/site/ExperienceList'
import { Reveal } from '~/components/site/motion'

export const Route = createFileRoute('/resume')({
  head: () => ({ meta: [{ title: `Résumé · ${site.name}` }] }),
  component: Resume,
})

function Resume() {
  return (
    <main className="page">
      <div className="container">
        <Reveal>
          <Link to="/" className="ulink back">
            ← Back to portfolio
          </Link>
        </Reveal>
        <Reveal>
          <h1 className="page-title">Résumé</h1>
          <p className="page-lead">
            Download or preview Rohan Sinha's official engineering résumé below, covering machine learning
            architectures, models shipped, and technical background.
          </p>
          <div className="row-btns">
            <a className="pill pill-solid pill-lg" href="/resume.pdf" target="_blank" rel="noreferrer">
              Open PDF ↗
            </a>
            <a className="pill pill-outline pill-lg" href={`mailto:${site.email}`}>
              Email me
            </a>
          </div>
        </Reveal>

        <div className="section-head page-section">
          <Reveal>
            <h2 className="h2">Work experience</h2>
          </Reveal>
        </div>
        <ExperienceList />

        <Reveal className="pdf-wrap">
          <object data="/resume.pdf" type="application/pdf" className="pdf" aria-label="Résumé PDF preview">
            <p className="muted">
              Your browser can’t preview PDFs here —{' '}
              <a className="ulink" href="/resume.pdf" target="_blank" rel="noreferrer">
                open the résumé
              </a>
              .
            </p>
          </object>
        </Reveal>
      </div>
    </main>
  )
}
