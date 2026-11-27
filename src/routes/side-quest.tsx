import { createFileRoute, Link } from '@tanstack/react-router'
import { site } from '~/data/site'
import { Reveal } from '~/components/site/motion'

export const Route = createFileRoute('/side-quest')({
  head: () => ({ meta: [{ title: `${site.sideQuest.title} · ${site.name}` }] }),
  component: SideQuest,
})

function SideQuest() {
  return (
    <main className="page">
      <div className="container">
        <Reveal>
          <Link to="/" className="ulink back">
            ← Back to portfolio
          </Link>
        </Reveal>
        <Reveal>
          <span className="eyebrow">{site.sideQuest.kicker}</span>
          <h1 className="page-title">{site.sideQuest.title}</h1>
          <p className="page-lead">{site.sideQuest.body}</p>
        </Reveal>
        <ul className="grid-3 bordered page-section">
          {site.sideQuest.items.map((t, i) => (
            <Reveal as="li" className="cell shelf-cell" key={t} delay={(i % 3) * 80}>
              <span className="cell-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="cell-title">{t}</h3>
            </Reveal>
          ))}
        </ul>
      </div>
    </main>
  )
}
