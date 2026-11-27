import { useEffect, useState } from 'react'
import { projects } from '~/data/site'
import { Parallax, prefersReducedMotion, scrollToId } from './motion'
import { ProjectCover } from './ProjectCover'

const INTERVAL = 4200
const R = 20
const CIRC = 2 * Math.PI * R

// Full-width cross-fading slideshow of every project, with a pause button
// wrapped in a progress ring (bottom-right).
export function Showcase() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) setPaused(true)
  }, [])

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => {
      setActive((a) => (a + 1) % projects.length)
      setCycle((c) => c + 1)
    }, INTERVAL)
    return () => clearTimeout(t)
  }, [paused, cycle])

  const toggle = () => {
    setPaused((p) => !p)
    setCycle((c) => c + 1)
  }

  return (
    <div className="showcase">
      <a
        href="#work"
        className="showcase-link"
        data-cursor="view"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('work')
        }}
        aria-label="Jump to selected work"
      >
        <Parallax className="showcase-frame">
          {projects.map((p, i) => (
            <div key={p.slug} className={`showcase-slide ${i === active ? 'is-active' : ''}`} aria-hidden={i !== active}>
              <ProjectCover project={p} index={i} wide />
            </div>
          ))}
        </Parallax>
      </a>
      <div className="showcase-ctrl">
        <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
          <circle cx="22" cy="22" r={R} className="ring-track" />
          <circle
            key={cycle}
            cx="22"
            cy="22"
            r={R}
            className={`ring-progress ${paused ? 'is-paused' : ''}`}
            style={{ strokeDasharray: CIRC, strokeDashoffset: CIRC, animationDuration: `${INTERVAL}ms` }}
          />
        </svg>
        <button type="button" onClick={toggle} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
          {paused ? (
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <rect x="3.5" y="2.5" width="3" height="11" fill="currentColor" />
              <rect x="9.5" y="2.5" width="3" height="11" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>
      <div className="showcase-count" aria-hidden="true">
        {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
      </div>
    </div>
  )
}
