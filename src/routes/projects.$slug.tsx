import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { projects } from '~/data/site'
import { Parallax, Reveal } from '~/components/site/motion'
import { ProjectCover } from '~/components/site/ProjectCover'

export const Route = createFileRoute('/projects/$slug')({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug)
    if (!project) throw notFound()
    return project
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.title} · Case study` : 'Case study' }],
  }),
  component: CaseStudy,
  notFoundComponent: () => (
    <main className="page">
      <div className="container">
        <Link to="/" className="ulink back">
          ← Back
        </Link>
        <h1 className="page-title">Not found</h1>
      </div>
    </main>
  ),
})

function CaseStudy() {
  const p = Route.useLoaderData()
  const index = projects.findIndex((x) => x.slug === p.slug)
  const next = projects[(index + 1) % projects.length]

  const sections = [
    { label: 'The problem', text: p.problem },
    { label: 'What I built', text: p.built },
    { label: 'Trade-offs', text: p.tradeoffs },
  ]

  return (
    <main className="page">
      <div className="container">
        <Reveal>
          <Link to="/" hash="work" className="ulink back">
            ← Back to portfolio
          </Link>
        </Reveal>
        <Reveal>
          <span className="eyebrow">{p.eyebrow}</span>
          <h1 className="page-title">{p.title}</h1>
          <p className="page-lead">{p.blurb}</p>
        </Reveal>

        <Reveal className="case-meta">
          <dl className="facts facts-3">
            {p.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="row-btns">
            {p.live && !p.huggingface && (
              <a className="pill pill-solid" href={p.live} target="_blank" rel="noreferrer">
                Live site ↗
              </a>
            )}
            {p.huggingface && (
              <a className="pill pill-solid" href={p.huggingface} target="_blank" rel="noreferrer">
                Hugging Face Model ↗
              </a>
            )}
            {p.github && (
              <a className="pill pill-outline" href={p.github} target="_blank" rel="noreferrer">
                GitHub repo ↗
              </a>
            )}
          </div>
        </Reveal>

        <Reveal>
          <Parallax className="case-media">
            <ProjectCover project={p} index={index} wide />
          </Parallax>
        </Reveal>

        <Reveal className="chips case-tags">
          {p.tags.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </Reveal>

        <div className="rows">
          {sections.map((s) => (
            <Reveal as="article" className="row case-row" key={s.label}>
              <span className="eyebrow">{s.label}</span>
              <p className="case-text">{s.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Link to="/projects/$slug" params={{ slug: next.slug }} className="next" data-cursor="view">
            <span className="eyebrow">Next project</span>
            <span className="next-title">
              {next.title} <span aria-hidden="true">→</span>
            </span>
          </Link>
        </Reveal>
      </div>
    </main>
  )
}
