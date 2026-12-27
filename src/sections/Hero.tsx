import { person } from '../lib/content.ts'
import { Cutoff } from '../parts/Cutoff.tsx'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page hero-copy">
        <h1 id="hero-title" className="display">I work out where to draw the line.</h1>
        <div className="hero-side">
          <p className="lede">Senior data analyst in credit risk at {person.employer}, based in {person.city}. I test lending rules and validate risk models.</p>
          <div className="actions">
            <a href={`mailto:${person.email}`} className="btn btn-solid">Email me</a>
            <a href={person.linkedin} className="btn" target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
      </div>
      <Cutoff />
    </section>
  )
}
