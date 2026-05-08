import { ThemeProvider, useTheme } from './ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Scene3D from './components/Scene3D'
import Contact from './components/Contact'
import Footer from './components/Footer'

function AppInner() {
  const { isDark } = useTheme()

  return (
    <div className={`${isDark ? 'bg-[#0a0a0f] text-white' : 'bg-[#f8f7ff] text-[#0f0720]'} transition-colors duration-300`}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Scene3D />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  )
}
