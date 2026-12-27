import { certificates, education, languages, person, skills } from '../lib/content.ts'

const base = import.meta.env.BASE_URL

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="page about">
        <div className="about-who">
          <h2 id="about-title" className="heading">About</h2>
          <img src={`${base}kamila.webp`} alt={`Portrait of ${person.name}`} width={480} height={600} loading="lazy" decoding="async" className="portrait" />
          <p className="lede">I have worked with data in telecom, banking, payments and lending since 2022.</p>
          <h3 className="small soft about-label">Education</h3>
          <ul className="degrees">
            {education.map((e) => <li key={e.degree}>{e.degree}<span className="small soft">{e.school}, {e.year}</span></li>)}
          </ul>
        </div>
        <dl className="facts">
          {skills.map((g) => (
            <div key={g.group}><dt>{g.group}</dt><dd>{g.items.join(', ')}</dd></div>
          ))}
          <div><dt>Certificates</dt><dd>{certificates.map((c) => <p key={c}>{c}</p>)}</dd></div>
          <div>
            <dt>Languages</dt>
            <dd>{languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(', ')}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
