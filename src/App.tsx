import Navbar from './components/layout/Navbar.tsx'
import Hero from './sections/Hero.tsx'
import About from './sections/About.tsx'
import Skills from './sections/Skills.tsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
      </main>
    </>
  )
}

export default App
