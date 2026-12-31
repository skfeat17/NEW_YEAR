import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Sparkles, Heart } from 'lucide-react'
import { siteConfig } from '../data/memories'

const burstParticles = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2
  const distance = 120 + (i % 3) * 45
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    isHeart: i % 2 === 0,
  }
})

const partyRibbons = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  left: `${(i * 3.9) % 100}%`,
  delay: (i % 7) * 0.35,
  duration: 3.4 + (i % 4) * 0.6,
  width: i % 3 === 0 ? 10 : 7,
  height: i % 2 === 0 ? 22 : 16,
  color:
    i % 4 === 0
      ? '#e88d96'
      : i % 4 === 1
      ? '#f2c98a'
      : i % 4 === 2
      ? '#f4a2b8'
      : '#ffd166',
  sway: (i % 2 === 0 ? 1 : -1) * (25 + (i % 3) * 15),
}))

export default function NewYearFinale({ onReplay, onGiftOpen }) {
  const [opened, setOpened] = useState(false)

  const handleOpenGift = () => {
    setOpened(true)
    if (onGiftOpen) onGiftOpen()
  }

  return (
    <section className="finale-section">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="surprise-box"
            type="button"
            className="surprise-box-btn"
            onClick={handleOpenGift}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            viewport={{ once: false, amount: 0.35 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 160, damping: 16 }}
          >
            <motion.div
              className="surprise-icon-wrap"
              animate={{ rotate: [-5, 5, -5], y: [0, -7, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Gift size={40} />
            </motion.div>
            <span className="surprise-tap-text">A Little Something</span>
            <span className="surprise-hint">Tap to open your gift ✨</span>
          </motion.button>
        ) : (
          <motion.div
            key="surprise-reveal-wrap"
            style={{
              position: 'relative',
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Falling Party Ribbons & Confetti */}
            <div
              aria-hidden="true"
              style={{
                position: 'fixed',
                inset: 0,
                pointerEvents: 'none',
                overflow: 'hidden',
                zIndex: 20,
              }}
            >
              {partyRibbons.map((r) => (
                <motion.div
                  key={r.id}
                  style={{
                    position: 'absolute',
                    top: '-30px',
                    left: r.left,
                    width: `${r.width}px`,
                    height: `${r.height}px`,
                    backgroundColor: r.color,
                    borderRadius: '3px',
                  }}
                  initial={{ y: -40, opacity: 0, rotate: 0 }}
                  animate={{
                    y: ['0vh', '110vh'],
                    x: [0, r.sway, -r.sway * 0.6, r.sway * 0.4],
                    rotate: [0, 180, 360, 540],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: r.duration,
                    delay: r.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              ))}
            </div>

            <motion.div
              className="finale-card"
              initial={{ opacity: 0, scale: 0.7, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 130, damping: 15 }}
            >
              {/* Radial Confetti / Heart Burst */}
              {burstParticles.map((p) => (
                <motion.div
                  key={p.id}
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    color: p.isHeart ? 'var(--accent-rose)' : 'var(--accent-gold)',
                    pointerEvents: 'none',
                  }}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{
                    x: p.x,
                    y: p.y,
                    scale: [0, 1.4, 0.9],
                    opacity: [1, 1, 0],
                  }}
                  transition={{ duration: 1.3, ease: 'easeOut' }}
                >
                  {p.isHeart ? (
                    <Heart size={18} fill="currentColor" />
                  ) : (
                    <Sparkles size={18} />
                  )}
                </motion.div>
              ))}

              <motion.p
                className="finale-subtitle"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
              >
                {siteConfig.newYearSubtitle}
              </motion.p>

              <motion.h2
                className="finale-title"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.55 }}
              >
                {siteConfig.newYearTitle}
              </motion.h2>

              <motion.div
                className="surprise-video-wrap"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
              >
                <video
                  src={siteConfig.surpriseVideoUrl}
                  className="surprise-video"
                  autoPlay
                  playsInline
                  controls
                />
              </motion.div>

              <motion.p
                className="finale-message"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.6 }}
              >
                {siteConfig.newYearMessage}
              </motion.p>

              <motion.p
                className="finale-signoff"
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.58, duration: 0.5 }}
              >
                <span>{siteConfig.signOff.replace(/❤️/g, '').trim()}</span>
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="roseGoldHeart" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#e88d96" />
                      <stop offset="100%" stopColor="#f2c98a" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    fill="url(#roseGoldHeart)"
                  />
                  <path
                    d="M18.5 2.5L19 4l1.5.5L19 5l-.5 1.5L18 5l-1.5-.5L18 4l.5-1.5z"
                    fill="#f2c98a"
                  />
                </svg>
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
