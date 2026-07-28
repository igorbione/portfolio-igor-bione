import { useDocumentMeta } from './hooks/useDocumentMeta'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/hero/Hero'
import { About } from './components/about/About'
import { Projects } from './components/projects/Projects'
import { Teaching } from './components/teaching/Teaching'
import { Writing } from './components/writing/Writing'
import { ScientificArticles } from './components/articles/ScientificArticles'

function App() {
  useDocumentMeta()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Teaching />
        <Writing />
        <ScientificArticles />
      </main>
      <Footer />
    </>
  )
}

export default App
