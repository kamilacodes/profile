import { useEffect, useRef, useState } from 'react'
import { uzum } from '../lib/content.ts'
import { Swarm } from '../parts/Swarm.tsx'

/**
 * Her Uzum analyses beside a crowd that acts out the chosen one. It moves on by itself when the
 * line above the open item has filled; pointing at the list, focusing it or scrolling away holds it.
 */
export function Work() {
  const [open, setOpen] = useState(0)
  const [seen, setSeen] = useState(false)
  const stage = useRef<HTMLElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(!!e?.isIntersecting), { threshold: 0.5 })
    io.observe(stage.current!)
    return () => io.disconnect()
  }, [])

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="page work">
        <div className="work-head">
          <h2 id="work-title" className="heading">Analysis that shaped credit decisions at Uzum</h2>
          <p className="lede soft section-intro">{uzum.intro}</p>
        </div>
        <ul className="cases" data-running={seen || undefined}>
          {uzum.results.map((r, i) => (
            <li key={r.area} className="case" data-open={i === open || undefined}>
              {i === open && <span key={open} className="case-time" aria-hidden="true" onAnimationEnd={() => setOpen((open + 1) % uzum.results.length)} />}
              <h3 className="title"><button type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>{r.outcome}</button></h3>
              <p className="soft">{r.how}</p>
            </li>
          ))}
        </ul>
        <figure ref={stage} className="work-stage">
          <Swarm scene={open} />
          <figcaption className="small soft">Illustration with invented clients and proportions.</figcaption>
        </figure>
      </div>
    </section>
  )
}
