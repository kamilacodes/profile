import { useEffect, useRef } from 'react'
import { person, thesis } from '../lib/content.ts'
import { Forecast } from '../parts/Forecast.tsx'

const { solar, load } = thesis
const at = (v: number) => `${((v - 80) / 15) * 100}%`

const ROWS = [
  { name: 'Solar model', value: solar.coverage, note: 'Clears the usual test. Ours still rates it red: its errors follow a pattern.', flag: true },
  { name: 'German electricity load, before', value: load.before, note: 'Too confident: the real value falls outside the forecast range too often.', flag: true },
  { name: 'The same model, recalibrated', value: load.after, from: load.before, note: `Conformal prediction brings it to the line, with ranges ${load.wider}% wider.`, flag: false },
]

/** The thesis on the same idea as the hero: a line to clear, and why clearing it is not enough. */
export function Thesis() {
  const coverage = useRef<HTMLDivElement>(null)

  // The readings slide to their places the first time they come into view.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return
      coverage.current!.dataset.seen = ''
      io.disconnect()
    }, { threshold: 0.4 })
    io.observe(coverage.current!)
    return () => io.disconnect()
  }, [])

  return (
    <section id="thesis" className="section section-dark" aria-labelledby="thesis-title">
      <div className="page">
        <h2 id="thesis-title" className="heading">A model can clear the line and still be wrong</h2>
        <p className="lede soft section-intro">
          Banks check risk models with the Basel traffic-light test. My master’s thesis built an open-source version for energy forecasts.
        </p>
      </div>
      <Forecast />
      <div className="page">
        <div ref={coverage} className="coverage">
          <p className="coverage-key small soft">Coverage: how often the real value lands inside the forecast range.</p>
          <p className="coverage-target small" aria-hidden="true" style={{ '--at': at(solar.target) } as React.CSSProperties}><span>{solar.target}% target</span></p>
          {ROWS.map((r) => (
            <div key={r.name} className="coverage-row">
              <div>
                <h3 className="title">{r.name}</h3>
                <p className="soft">{r.note}</p>
              </div>
              <div className="coverage-track" style={{ '--at': at(solar.target), '--v': at(r.value), '--from': at(r.from ?? 80) } as React.CSSProperties}>
                <span className="coverage-slide">
                  <span className={r.flag ? 'coverage-dot is-flagged' : 'coverage-dot'} aria-hidden="true" />
                  <span className="coverage-value small">{r.value}%<span className="sr-only"> coverage</span></span>
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="thesis-foot">
          <a href={person.thesisRepo} className="btn" target="_blank" rel="noopener">View the code</a>
          <p className="small soft">{thesis.title}. Lund University, 2026.</p>
        </div>
      </div>
    </section>
  )
}
