import { useEffect, useState } from 'react'
import { site } from '~/data/site'
import { lockScroll, prefersReducedMotion } from './motion'

const COLUMNS = 4

// First-load screen: counts 0 → 100 %, then four columns lift away
// (staggered) to reveal the page. Adds `is-ready` to <html> for the hero.
export function Preloader() {
  const [pct, setPct] = useState(0)
  const [phase, setPhase] = useState<'count' | 'lift' | 'done'>('count')

  useEffect(() => {
    const html = document.documentElement
    if (prefersReducedMotion()) {
      html.classList.add('is-ready')
      setPhase('done')
      return
    }
    lockScroll(true)
    const start = performance.now()
    const duration = 1500
    let raf = 0
    let t1: ReturnType<typeof setTimeout>
    let t2: ReturnType<typeof setTimeout>
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
        return
      }
      t1 = setTimeout(() => {
        setPhase('lift')
        html.classList.add('is-ready')
        lockScroll(false)
        t2 = setTimeout(() => setPhase('done'), 1300)
      }, 180)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t1)
      clearTimeout(t2)
      lockScroll(false)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div className={`loader ${phase === 'lift' ? 'is-lifting' : ''}`} aria-hidden="true">
      <div className="loader-cols">
        {Array.from({ length: COLUMNS }, (_, i) => (
          <span key={i} style={{ transitionDelay: `${i * 70}ms` }} />
        ))}
      </div>
      <div className="loader-name">
        <span>{site.firstName}</span>
        <em>{site.lastName}</em>
      </div>
      <div className="loader-role">{site.role}</div>
      <div className="loader-pct">{pct}%</div>
    </div>
  )
}
