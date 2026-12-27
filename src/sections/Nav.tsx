import { useEffect, useRef, useState } from 'react'
import { person } from '../lib/content.ts'
import { MotionToggle } from '../parts/MotionToggle.tsx'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'thesis', label: 'Thesis' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

/** The section crossing the upper part of the screen, or none while the hero is up. */
function useCurrent() {
  const [current, setCurrent] = useState<string>()
  useEffect(() => {
    const seen = new Set<string>()
    let ended = false
    const update = () => setCurrent(ended ? 'contact' : LINKS.findLast((l) => seen.has(l.id))?.id)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target.id)
        else seen.delete(e.target.id)
      }
      update()
    }, { rootMargin: '-35% 0px -60% 0px' })
    // The footer is too short to reach that line, so it counts once most of it shows.
    const end = new IntersectionObserver(([e]) => {
      ended = !!e?.isIntersecting
      update()
    }, { threshold: 0.8 })
    for (const l of LINKS) io.observe(document.getElementById(l.id)!)
    end.observe(document.getElementById('contact')!)
    return () => {
      io.disconnect()
      end.disconnect()
    }
  }, [])
  return current
}

export function Nav() {
  const current = useCurrent()
  const list = useRef<HTMLUListElement>(null)
  const menu = useRef<HTMLDetailsElement>(null)

  // Slides the marker under the current link.
  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>('[aria-current]')
    list.current?.style.setProperty('--x', `${link?.offsetLeft ?? 0}px`)
    list.current?.style.setProperty('--w', String(link?.offsetWidth ?? 0))
  }, [current])

  // Escape, or a tap elsewhere, closes the phone menu.
  useEffect(() => {
    const close = (e: Event) => {
      const el = menu.current!
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !el.contains(e.target as Node)) el.open = false
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [])

  const links = LINKS.map((l) => (
    <li key={l.id}><a href={`#${l.id}`} className="nav-link" aria-current={l.id === current ? 'true' : undefined}>{l.label}</a></li>
  ))
  return (
    <header className="bar">
      <div className="page nav">
        <a href="#top" className="nav-link nav-name">{person.name}</a>
        <nav aria-label="Primary" className="nav-wide">
          <ul ref={list} className="nav-links">{links}</ul>
        </nav>
        <div className="nav-end">
          <MotionToggle />
          <a href={`mailto:${person.email}`} className={current ? 'btn btn-small btn-solid' : 'btn btn-small'}>Email me</a>
          <details ref={menu} className="menu">
            <summary aria-label="Menu">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7h14M3 13h14" /></svg>
            </summary>
            <nav aria-label="Menu" onClick={() => { menu.current!.open = false }}><ul>{links}</ul><MotionToggle /></nav>
          </details>
        </div>
      </div>
    </header>
  )
}
