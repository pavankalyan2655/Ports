import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

export function Footer() {
  return (
    <footer style={{ padding: '32px 0', borderTop: '1px solid color-mix(in srgb, var(--text) 12%, transparent)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ color: 'var(--muted)' }}>© {new Date().getFullYear()} Made with ❤️ using React & Spring Boot</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <a aria-label="GitHub" href="https://github.com/example" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a aria-label="LinkedIn" href="https://linkedin.com/in/example" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a aria-label="Twitter" href="https://twitter.com/example" target="_blank" rel="noreferrer"><FaTwitter /></a>
        </div>
      </div>
    </footer>
  )
}
