import './App.css'
import { Toaster } from 'react-hot-toast'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { ThemeProvider } from './theme/ThemeProvider'

function App() {
  return (
    <ThemeProvider>
      <div className="app-root">
        <div className="stars" aria-hidden="true" />
        <Navbar />
        <div className="sticky-nav-spacer" />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
    </ThemeProvider>
  )
}

export default App
