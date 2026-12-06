import { useCallback, useEffect, useState } from 'react'
import Loader from './components/Loader'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutScene from './components/AboutScene'
import Expertise from './components/Expertise'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import AvatarTraveler from './components/AvatarTraveler'
import { LanguageProvider } from './LanguageContext'
import { useReveal } from './hooks'
import { initSmoothScroll } from './smooth'
import { showHighlights } from './config'

function Site() {
  useReveal()
  useEffect(() => initSmoothScroll(), [])
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutScene />
        <Expertise />
        <Projects />
        <Journey />
        {showHighlights && <Testimonials />}
        <Contact />
      </main>
      <AvatarTraveler />
    </>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])
  return (
    <LanguageProvider>
      <Background />
      {loading ? <Loader onDone={done} /> : <Site />}
    </LanguageProvider>
  )
}
