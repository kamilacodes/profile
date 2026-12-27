import { next, person } from '../lib/content.ts'

// One wave is 1000 wide and the drawing holds two, so sliding it by half loops without a seam.
const WAVE = 'M0 40C160 0 330 0 500 40S840 80 1000 40 1330 0 1500 40 1840 80 2000 40V100H0Z'

export function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="waves" aria-hidden="true">
        <svg viewBox="0 0 2000 100" preserveAspectRatio="none"><path d={WAVE} /></svg>
        <svg viewBox="0 0 2000 100" preserveAspectRatio="none"><path d={WAVE} /></svg>
      </div>
      <div className="contact-body">
        <div className="page">
          <h2 id="contact-title" className="heading">Get in touch</h2>
          <p className="lede section-intro">Next: {next.charAt(0).toLowerCase() + next.slice(1)}</p>
          <a href={`mailto:${person.email}`} className="email">{person.email}</a>
          <div className="contact-foot">
            <a href={person.linkedin} className="btn btn-solid" target="_blank" rel="noopener">LinkedIn</a>
            <p className="small">© {__BUILD_YEAR__} {person.name}, {person.city}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
