import { useRouterState } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { prefersReducedMotion, scrollToId, scrollToTop } from './motion'

// Layout effect on the client so the curtain is painted with the new page; plain effect during SSR.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

// On every client-side route change: reset scroll (or jump to the #hash)
// and lift four dark columns away from the new page.
export function PageCurtain() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const hash = useRouterState({ select: (s) => s.location.hash })
  const first = useRef(true)
  const [run, setRun] = useState(0)

  useIsoLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (hash) setTimeout(() => scrollToId(hash, true), 30)
    else scrollToTop()
    if (!prefersReducedMotion()) setRun((n) => n + 1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  if (!run) return null
  return (
    <div className="curtain" key={run} aria-hidden="true">
      {Array.from({ length: 4 }, (_, i) => (
        <span key={i} style={{ animationDelay: `${i * 60}ms` }} />
      ))}
    </div>
  )
}
