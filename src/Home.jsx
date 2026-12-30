import { Link } from 'react-router-dom'
import Worksite from './Worksite.jsx'
import { education, email, jobs, skills } from './data.js'

export default function Home() {
  return (
    <main>
      <header className="sky">
        <p>Vishal Narayan Singh, Software Development Engineer</p>
        <h2>I build the software that keeps mines moving.</h2>
        <p className="intro">Java, Spring Boot, Angular and React developer based in Chandigarh.</p>
        <Link className="go" to="/projects">View projects</Link>
        <Worksite />
      </header>

      <section className="layer soil">
        <h2>Skills</h2>
        {Object.entries(skills).map(([group, items]) => (
          <div className="seam" key={group}>
            <h3>{group}</h3>
            <p>{items.map((s) => <span className="rock" key={s}>{s}</span>)}</p>
          </div>
        ))}
      </section>

      <section className="layer stone">
        <h2>Work history</h2>
        {jobs.map((j) => (
          <article key={j.title}>
            <h3>{j.title}</h3>
            <p>{j.when}</p>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </section>

      <section className="layer coal">
        <h2>Education</h2>
        {education.map(([course, school, result]) => (
          <article key={course}>
            <h3>{course}</h3>
            <p>{school}<br />{result}</p>
          </article>
        ))}
      </section>

      <section className="layer gold">
        <h2>You’ve reached the ore</h2>
        <a className="go" href={`mailto:${email}`}>Email me</a>
        <a className="go alt" href="https://github.com/vishalnsin">GitHub</a>
        <a className="go alt" href="https://linkedin.com/in/vishal-narayan-singh-64488225b/">LinkedIn</a>
      </section>
    </main>
  )
}
