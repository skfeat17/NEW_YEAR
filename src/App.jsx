import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import FloatingDecor from './components/FloatingDecor'
import BgmPlayer from './components/BgmPlayer'
import HeroSection from './components/HeroSection'
import TimelineSection from './components/TimelineSection'
import NewYearFinale from './components/NewYearFinale'

export default function App() {
  const lenisRef = useRef(null)
  const [bgmStopped, setBgmStopped] = useState(false)
  const [autoPlaying, setAutoPlaying] = useState(false)
  const slideIndexRef = useRef(0)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  // Auto-advance every 10 seconds until the user manually swipes/scrolls
  useEffect(() => {
    if (!autoPlaying) return

    const stopAutoPlay = () => setAutoPlaying(false)
    window.addEventListener('wheel', stopAutoPlay, { once: true })
    window.addEventListener('touchstart', stopAutoPlay, { once: true })

    const targets = Array.from(
      document.querySelectorAll('.memory-screen, .finale-section')
    )

    const timer = setInterval(() => {
      slideIndexRef.current += 1
      if (slideIndexRef.current >= targets.length) {
        setAutoPlaying(false)
        clearInterval(timer)
        return
      }
      const nextEl = targets[slideIndexRef.current]
      if (nextEl && lenisRef.current) {
        lenisRef.current.scrollTo(nextEl, { duration: 1.2 })
      } else if (nextEl) {
        nextEl.scrollIntoView({ behavior: 'smooth' })
      }
    }, 10000)

    return () => {
      clearInterval(timer)
      window.removeEventListener('wheel', stopAutoPlay)
      window.removeEventListener('touchstart', stopAutoPlay)
    }
  }, [autoPlaying])

  const handleStartMemories = () => {
    slideIndexRef.current = 0
    const firstMemory = document.querySelector('.memory-screen')
    if (firstMemory && lenisRef.current) {
      lenisRef.current.scrollTo(firstMemory, { duration: 1.2 })
    } else if (firstMemory) {
      firstMemory.scrollIntoView({ behavior: 'smooth' })
    }
    setAutoPlaying(true)
  }

  const handleReplay = () => {
    setBgmStopped(false)
    setAutoPlaying(false)
    slideIndexRef.current = 0
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.5 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <main>
      <FloatingDecor />
      <BgmPlayer isStopped={bgmStopped} />
      <HeroSection onStart={handleStartMemories} />
      <TimelineSection />
      <NewYearFinale
        onReplay={handleReplay}
        onGiftOpen={() => {
          setBgmStopped(true)
          setAutoPlaying(false)
        }}
      />
    </main>
  )
}
