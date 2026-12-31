import { useEffect, useRef } from 'react'
import { siteConfig } from '../data/memories'

export default function BgmPlayer({ isStopped }) {
  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = siteConfig.bgmDefaultVolume ?? 0.4
    }
  }, [])

  // Stop BGM when gift is opened
  useEffect(() => {
    if (isStopped && audioRef.current) {
      audioRef.current.pause()
    }
  }, [isStopped])

  // Auto-start BGM on mount or first valid user gesture
  useEffect(() => {
    if (isStopped) return

    const tryPlay = () => {
      if (!audioRef.current || isStopped) return
      audioRef.current
        .play()
        .then(() => cleanup())
        .catch(() => {})
    }

    const cleanup = () => {
      window.removeEventListener('pointerdown', tryPlay)
      window.removeEventListener('click', tryPlay)
      window.removeEventListener('touchstart', tryPlay)
      window.removeEventListener('touchend', tryPlay)
      window.removeEventListener('keydown', tryPlay)
    }

    tryPlay()
    window.addEventListener('pointerdown', tryPlay)
    window.addEventListener('click', tryPlay)
    window.addEventListener('touchstart', tryPlay)
    window.addEventListener('touchend', tryPlay)
    window.addEventListener('keydown', tryPlay)

    return cleanup
  }, [isStopped])

  return <audio ref={audioRef} src={siteConfig.bgmUrl} loop preload="auto" />
}
