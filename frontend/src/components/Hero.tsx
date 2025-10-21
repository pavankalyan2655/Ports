import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

export function Hero() {
  return (
    <section id="home">
      <div className="container" style={{ display: 'grid', gap: 24, alignItems: 'center', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <p style={{ color: 'var(--muted)', margin: 0 }}>Hi, I am</p>
          <h1 style={{ margin: '6px 0 8px', fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>Your Name</h1>
          <h3 style={{ margin: '0 0 14px', color: 'var(--accent)' }}>Spring Boot Developer</h3>
          <p style={{ maxWidth: 700 }}>
            Building modern APIs and full‑stack applications. I love clean architectures,
            performant systems, and delightful user experiences.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap' }}>
            <a className="btn primary" href="#" target="_blank" rel="noreferrer">Download Resume</a>
            <a className="btn" href="#contact">Contact Me</a>
            <div style={{ display: 'inline-flex', gap: 10, marginLeft: 6 }}>
              <a aria-label="GitHub" href="https://github.com/example" target="_blank" rel="noreferrer"><FaGithub size={22} /></a>
              <a aria-label="LinkedIn" href="https://linkedin.com/in/example" target="_blank" rel="noreferrer"><FaLinkedin size={22} /></a>
              <a aria-label="Twitter" href="https://twitter.com/example" target="_blank" rel="noreferrer"><FaTwitter size={22} /></a>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} viewport={{ once: true }}>
          <div className="card" style={{ height: 280, borderRadius: 24, display: 'grid', placeItems: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(500px 300px at 50% -10%, color-mix(in srgb, var(--accent) 30%, transparent), transparent)' }} />
            <div style={{ position: 'relative', textAlign: 'center' }}>
              <div style={{ fontSize: 18, color: 'var(--muted)' }}>Available for freelance</div>
              <div style={{ fontSize: 42, fontWeight: 800 }}>Let’s build something great</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
