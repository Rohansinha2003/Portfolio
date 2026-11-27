import { useEffect, useRef } from 'react'

// Small dot that follows the pointer, grows over interactive elements and
// shows a label over elements marked data-cursor="view".
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor')

    let x = -100
    let y = -100
    let cx = x
    let cy = y
    let raf = 0
    let visible = false

    const loop = () => {
      cx += (x - cx) * 0.22
      cy += (y - cy) * 0.22
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (!visible) {
        cx = x
        cy = y
        visible = true
        el.classList.add('is-visible')
      }
    }
    const onOver = (e: Event) => {
      const t = e.target as Element | null
      const view = t?.closest('[data-cursor="view"]')
      const text = t?.closest('input, textarea')
      const hit = t?.closest('a, button, [data-cursor]')
      el.classList.toggle('is-view', !!view)
      el.classList.toggle('is-hover', !!hit && !view)
      el.classList.toggle('is-text', !!text)
    }
    const onLeave = () => {
      visible = false
      el.classList.remove('is-visible')
    }
    const onDown = () => el.classList.add('is-down')
    const onUp = () => el.classList.remove('is-down')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className="cursor-dot" />
      <span className="cursor-label">View</span>
    </div>
  )
}
