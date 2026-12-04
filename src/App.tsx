import Navbar from './components/layout/Navbar.tsx'
import Hero from './sections/Hero.tsx'
import About from './sections/About.tsx'
import Skills from './sections/Skills.tsx'
import Projects from './sections/Projects.tsx'
import Education from './sections/Education.tsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
      </main>
    </>
  )
}

export default App
