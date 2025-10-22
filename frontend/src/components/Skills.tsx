import { motion } from 'framer-motion'
import { skills } from '../data/skills'

export function Skills() {
  return (
    <section id="skills">
      <header className="container">
        <h2>Skills</h2>
        <p>Technologies I use to build production‑ready systems.</p>
      </header>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        {skills.map(({ name, Icon, note }) => (
          <motion.div key={name} className="card" title={note}
            whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', borderRadius: 12, background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}>
              <Icon size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700 }}>{name}</div>
              <div style={{ color: 'var(--muted)', fontSize: 13 }}>{note}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
