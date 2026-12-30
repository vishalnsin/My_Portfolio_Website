import { projects } from './data.js'

export default function Projects() {
  return (
    <main className="layer clay" style={{ marginTop: 0, minHeight: '100svh', clipPath: 'none' }}>
      <h2>Projects</h2>
      <div className="cards">
        {projects.map((p) => (
          <div key={p.name}>
            <h3>{p.name}</h3>
            <p><strong>{p.role}</strong></p>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
