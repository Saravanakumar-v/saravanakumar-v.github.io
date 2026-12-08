import CareerChart from './components/CareerChart'
import { education, jobs, profile, projects, skills } from './data'

const tickerItems = skills.flatMap(([, list]) => list)

export default function App() {
  return (
    <>
      <nav className="nav">
        <div className="wrap">
          <a className="mark" href="#top">SKV<b>.</b></a>
          <div className="links">
            <a href="#work">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header className="band hero" id="top">
        <div className="wrap">
          <div className="head">
            <div>
              <h1 className="name">{profile.name}</h1>
              <p className="role">{profile.role}</p>
            </div>
            <div>
              <p className="lede">{profile.intro}</p>
              <div className="cta">
                <a className="btn pri" href="#contact">Get in touch</a>
                <a className="btn sec" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="btn sec" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>
          <CareerChart />
        </div>
      </header>

      <div className="ticker" aria-hidden="true">
        <div className="tape">
          {[...tickerItems, ...tickerItems].map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>

      <section className="band" id="work">
        <div className="wrap">
          <h2>Experience</h2>
          <div className="jobs">
            {jobs.map((j) => (
              <article className="job" key={j.title}>
                <div>
                  <div className="when">{j.when}</div>
                  <div className="where">{j.where}</div>
                </div>
                <div>
                  <h3>{j.title}</h3>
                  {j.summary && <p className="intro">{j.summary}</p>}
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt" id="projects">
        <div className="wrap">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article className="card" key={p.name}>
                <div className="meta">{p.meta}</div>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                {p.link && <a href={p.link.href} target="_blank" rel="noreferrer">{p.link.label} ↗</a>}
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="skills">
        <div className="wrap">
          <h2>Skills</h2>
          <div className="sk">
            {skills.map(([group, list]) => (
              <div key={group}>
                <h3>{group}</h3>
                <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="edu">
            <div><h3>{education.degree}</h3><p>{education.school}</p></div>
            <div><h3>Certifications</h3><p>{education.certifications}</p></div>
          </div>
        </div>
      </section>

      <section className="band contact" id="contact">
        <div className="wrap">
          <h2>Let’s build something fast.</h2>
          <p>{profile.openTo}</p>
          <div className="rows">
            <a href={`mailto:${profile.email}`}><span>Email</span><b>{profile.email}</b></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><b>in/saravanakumar19</b></a>
            <a href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span><b>Saravanakumar-v</b></a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>{profile.name} · {profile.location}</span>
          <span>Built with React, TypeScript and Vite</span>
        </div>
      </footer>
    </>
  )
}
