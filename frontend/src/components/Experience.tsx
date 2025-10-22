import { experience } from '../data/experience'

export function Experience() {
  return (
    <section id="experience">
      <header className="container">
        <h2>Experience</h2>
        <p>Timeline of roles and client work.</p>
      </header>
      <div className="container" style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 12, top: 0, bottom: 0, width: 2, background: 'color-mix(in srgb, var(--text) 16%, transparent)' }} />
        <div style={{ display: 'grid', gap: 18 }}>
          {experience.map((item) => (
            <div key={`${item.company}-${item.period}`} style={{ display: 'grid', gridTemplateColumns: '30px 1fr', gap: 12 }}>
              <div style={{ width: 26, height: 26, borderRadius: 999, border: '2px solid var(--accent)', background: 'var(--card)', marginLeft: 0 }} />
              <div className="card" style={{ padding: 16, borderRadius: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                  <strong>{item.role}</strong>
                  <span style={{ color: 'var(--muted)' }}>{item.period}</span>
                </div>
                <div style={{ color: 'var(--muted)' }}>{item.company}</div>
                <p style={{ margin: '8px 0 0' }}>{item.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
