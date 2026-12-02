import { useEffect } from 'react'
import Lenis from 'lenis'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import { Intro, Portfolio, Bleed, Journal } from './components/Portfolio'
import { About, Services, Testimonials, FAQ } from './components/Content'

export default function App() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.25, anchors: true })
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [])
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Portfolio />
        <Bleed />
        <Journal />
        <About />
        <Services />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
