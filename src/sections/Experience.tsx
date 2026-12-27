import { research, roles } from '../lib/content.ts'

/** Her roles, newest first, along a line that fills as you read down. */
export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="page">
        <h2 id="experience-title" className="heading">Experience</h2>
        <ol className="roles">
          {roles.map((r) => (
            <li key={r.id} className="role" data-current={!r.to || undefined}>
              <p className="small soft role-when">{r.years}</p>
              <div>
                <h3 className="title">{r.company}</h3>
                <p>{r.role}</p>
              </div>
              <div>
                <p>{r.did}</p>
                {r.about && <p className="small soft">{r.about}</p>}
              </div>
            </li>
          ))}
        </ol>
        <div className="role role-research">
          <p className="small soft role-when">Research</p>
          <div>
            <h3 className="title">{research.title}</h3>
            <p>{research.topic}</p>
          </div>
          <p>{research.did}</p>
        </div>
      </div>
    </section>
  )
}
