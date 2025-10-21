import { projects } from '../data/projects'
import { motion } from 'framer-motion'

export function Projects() {
  return (
    <section id="projects">
      <header className="container">
        <h2>Projects</h2>
        <p>A few examples and client work.</p>
      </header>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {projects.map((p) => (
          <motion.article key={p.title} className="card" whileHover={{ y: -6 }} style={{ borderRadius: 18, overflow: 'hidden' }}>
            <div style={{ height: 140, background: 'linear-gradient(135deg, color-mix(in srgb, var(--accent) 30%, transparent), transparent)', opacity: 0.9 }} />
            <div style={{ padding: 16 }}>
              <h3 style={{ margin: '0 0 6px' }}>{p.title}</h3>
              <p style={{ margin: '0 0 10px', color: 'var(--muted)' }}>{p.description}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {p.tech.map((t) => (
                  <span key={t} style={{ fontSize: 12, padding: '6px 10px', borderRadius: 999, border: '1px solid color-mix(in srgb, var(--text) 14%, transparent)' }}>{t}</span>
                ))}
              </div>
              <div style={{ marginTop: 12 }}>
                <a className="btn" href={p.link} target="_blank" rel="noreferrer">View Demo</a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
