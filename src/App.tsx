import Navbar from './components/layout/Navbar.tsx'
import Hero from './sections/Hero.tsx'
import About from './sections/About.tsx'
import Skills from './sections/Skills.tsx'
import Projects from './sections/Projects.tsx'
import Education from './sections/Education.tsx'
import Certificates from './sections/Certificates.tsx'
import Contact from './sections/Contact.tsx'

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
        <Certificates />
        <Contact />
      </main>
    </>
  )
}

export default App
