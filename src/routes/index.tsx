import { createFileRoute, Link } from '@tanstack/react-router'
import { projects, site } from '~/data/site'
import { GithubActivity } from '~/components/GithubActivity'
import { AskAssistant } from '~/components/AskAssistant'
import { ExperienceList } from '~/components/site/ExperienceList'
import { mailto } from '~/components/site/Header'
import { Parallax, Reveal } from '~/components/site/motion'
import { ProjectCover } from '~/components/site/ProjectCover'
import { Showcase } from '~/components/site/Showcase'

export const Route = createFileRoute('/')({ component: Home })

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
)

function SectionTitle({ children, center = false }: { children: string; center?: boolean }) {
  return (
    <Reveal>
      <h2 className={`h2 ${center ? 'center' : ''}`}>{children}</h2>
    </Reveal>
  )
}

function Home() {
  const facts = [
    { k: 'Based', v: `${site.city}, India` },
    { k: 'Focus', v: site.marquee.slice(2).join(', ') },
    ...site.stats.map((s) => ({ k: s.label, v: s.value })),
    { k: 'Open for', v: 'AI/ML internships, full-time roles & collaborations' },
  ]
  const left = projects.filter((_, i) => i % 2 === 0)
  const right = projects.filter((_, i) => i % 2 === 1)

  return (
    <main>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="hero" id="top">
        <div className="container hero-inner">
          <h1 className="hero-title hero-anim">
            {site.role} based in{' '}
            <span className="grad-text hero-accent">{site.city}</span>.<br />
            <span className="hero-tagline">{site.tagline}</span>
          </h1>

          <dl className="facts hero-anim" style={{ transitionDelay: '120ms' }}>
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>

          <div className="hero-portrait hero-anim" style={{ transitionDelay: '220ms' }}>
            <Parallax className="hero-portrait-frame">
              <img src="/portrait.png" alt={site.name} />
            </Parallax>
            <div className="hero-portrait-glow" aria-hidden="true" />
            <span className="hero-badge">
              <i /> {site.handle} · {site.city.toLowerCase()}
            </span>
          </div>
        </div>
      </section>

      {/* ── Showcase ───────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <Reveal>
            <Showcase />
          </Reveal>
        </div>
      </section>

      {/* ── Selected work ──────────────────────────────────── */}
      <section className="section" id="work">
        <div className="container">
          <div className="section-head">
            <SectionTitle>Selected work</SectionTitle>
            <Reveal>
              <p className="lead-muted">
                Click any project to open the full case study — the problem, what I built and the trade-offs.
              </p>
            </Reveal>
          </div>
          <div className="work-grid">
            {[left, right].map((col, c) => (
              <div className={`work-col ${c === 1 ? 'work-col-offset' : ''}`} key={c}>
                {col.map((p) => {
                  const i = projects.indexOf(p)
                  return (
                    <Reveal key={p.slug}>
                      <Link to="/projects/$slug" params={{ slug: p.slug }} className="work-card" data-cursor="view">
                        <Parallax className="work-media">
                          <ProjectCover project={p} index={i} />
                        </Parallax>
                        <div className="work-caption">
                          <div className="work-caption-row">
                            <span className="work-title">{p.title}</span>
                            <span className="muted">{p.eyebrow}</span>
                          </div>
                          <p className="work-blurb">{p.blurb}</p>
                        </div>
                      </Link>
                    </Reveal>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills ("What I do") ───────────────────────────── */}
      <section className="section" id="skills">
        <div className="container">
          <SectionTitle center>Power levels</SectionTitle>
          <Reveal>
            <p className="lead-muted center narrow">
              My skills, honestly ranked — from the technologies I use to build AI projects like DeepNova and my coding
              model, to the tools I’m mastering and the concepts I’m exploring next.
            </p>
          </Reveal>
          <ul className="grid-3 bordered">
            {site.tiers.map((t, i) => (
              <Reveal as="li" className="cell" key={t.tier} delay={i * 80}>
                <span className="cell-num">
                  {String(i + 1).padStart(2, '0')} · Tier {t.tier}
                </span>
                <h3 className="cell-title">{t.name}</h3>
                <ul className="skill-list">
                  {t.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <div className="cta-row">
              <p className="cta-text grad-text">Have a role or project in mind? Let’s talk.</p>
              <a className="pill pill-solid pill-lg" href={mailto}>
                Get in touch <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Experience ─────────────────────────────────────── */}
      <section className="section" id="experience">
        <div className="container">
          <div className="section-head">
            <SectionTitle>Work experience</SectionTitle>
            <Reveal>
              <p className="lead-muted">
                Engineering robust machine learning pipelines, validating computer vision datasets, and solving
                real-world AI challenges in production.
              </p>
            </Reveal>
          </div>
          <ExperienceList />
        </div>
      </section>

      {/* ── Origin story ───────────────────────────────────── */}
      <section className="section" id="about">
        <div className="container">
          <div className="section-head">
            <SectionTitle>Origin story</SectionTitle>
          </div>
          <div className="rows">
            <Reveal as="article" className="row origin">
              <blockquote className="quote">“{site.quote}”</blockquote>
              <div className="origin-text">
                {site.origin.map((t) => (
                  <p key={t.slice(0, 24)}>{t}</p>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="grid-3 bordered no-top">
            {site.originCards.map((c, i) => (
              <Reveal className="cell" key={c.title} delay={i * 80}>
                <span className="cell-num">{c.label}</span>
                <h3 className="cell-title">{c.title}</h3>
                <p className="cell-body">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── GitHub ─────────────────────────────────────────── */}
      <section className="section" id="github">
        <div className="container">
          <div className="section-head">
            <SectionTitle>Live code activity</SectionTitle>
            <Reveal>
              <p className="lead-muted">
                Real-time telemetry pulled directly from the GitHub API — tracking active repositories, open-source AI
                models, algorithmic problem solving, and ongoing engineering commits.
              </p>
            </Reveal>
          </div>
          <Reveal>
            <GithubActivity />
          </Reveal>
        </div>
      </section>

      {/* ── Ask ────────────────────────────────────────────── */}
      <section className="section" id="ask">
        <div className="container ask-grid">
          <div>
            <SectionTitle>{`Ask ${site.firstName}`}</SectionTitle>
            <Reveal>
              <p className="lead-muted">
                In a hurry? Skip the scroll and ask the assistant. It only knows the resume and projects.
              </p>
            </Reveal>
          </div>
          <Reveal>
            <AskAssistant />
          </Reveal>
        </div>
      </section>

      {/* ── Side quest ─────────────────────────────────────── */}
      <section className="section" id="shelf">
        <div className="container">
          <div className="section-head split">
            <SectionTitle>Side quest</SectionTitle>
            <Reveal>
              <Link to="/side-quest" className="ulink muted-link">
                Open the shelf <Arrow />
              </Link>
            </Reveal>
          </div>
          <Reveal>
            <Link to="/side-quest" className="quest" data-cursor="view">
              <Parallax className="quest-media">
                <div className="quest-art">
                  <span className="eyebrow">{site.sideQuest.kicker}</span>
                  <span className="quest-art-title">{site.sideQuest.title}</span>
                </div>
              </Parallax>
              <div className="quest-body">
                <h3 className="work-title">{site.sideQuest.title}</h3>
                <p className="work-blurb">{site.sideQuest.body}</p>
                <ol className="quest-list">
                  {site.sideQuest.items.map((t, i) => (
                    <li key={t}>
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      {t}
                    </li>
                  ))}
                </ol>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────── */}
      <section className="section contact" id="contact">
        <div className="container">
          <Reveal>
            <p className="eyebrow wide">Let’s build something</p>
          </Reveal>
          <Reveal>
            <p className="lead-muted contact-sub">
              An algorithm to crack, a product to ship, or the latest thing you are into. Drop a line.
            </p>
          </Reveal>
          <Reveal>
            <a href={mailto} className="big-email">
              <span className="grad-text">
                {site.email}
                <i aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
