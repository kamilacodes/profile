import { About } from './sections/About.tsx'
import { Contact } from './sections/Contact.tsx'
import { Experience } from './sections/Experience.tsx'
import { Hero } from './sections/Hero.tsx'
import { Nav } from './sections/Nav.tsx'
import { Thesis } from './sections/Thesis.tsx'
import { Work } from './sections/Work.tsx'

export default function App() {
  return (
    <div id="top">
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <Thesis />
        <About />
      </main>
      <Contact />
    </div>
  )
}
