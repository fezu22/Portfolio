import Navbar from './components/Navbar'
import Intro from './components/Intro'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import SmoothScroll from './components/SmoothScroll'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-marker focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      {/* Fixed chrome lives outside the smooth wrapper so it does not scroll with it */}
      <Intro />
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <SmoothScroll>
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </div>
  )
}
