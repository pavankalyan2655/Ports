import { useTheme } from '../theme/ThemeProvider'
import { FaMoon, FaSun } from 'react-icons/fa'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <button aria-label="Toggle theme" className="btn" onClick={toggleTheme} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      {isDark ? <FaSun /> : <FaMoon />}
      {isDark ? 'Light' : 'Dark'}
    </button>
  )
}
