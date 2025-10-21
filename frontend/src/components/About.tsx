import { SiReact, SiSpringboot, SiJava, SiMysql } from 'react-icons/si'
import { motion } from 'framer-motion'

export function About() {
  return (
    <section id="about">
      <div className="container" style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <header>
            <h2>About Me</h2>
            <p>Spring Boot developer crafting reliable backends and React‑powered UIs.</p>
          </header>
          <p>
            I specialize in building RESTful services with Spring Boot and intuitive
            single‑page applications using React. I enjoy integrating frontend and backend,
            designing clean APIs, and focusing on performance and DX.
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 16, color: 'var(--muted)' }}>
            <SiJava size={22} />
            <SiSpringboot size={22} />
            <SiReact size={22} />
            <SiMysql size={22} />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <div className="card" style={{ padding: 24, borderRadius: 18 }}>
            <strong>What I bring</strong>
            <ul>
              <li>Robust API design and validation</li>
              <li>Clean architecture and testing mindset</li>
              <li>Responsive, accessible UX</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
