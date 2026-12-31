import { motion } from 'framer-motion'
import { Heart, ChevronDown } from 'lucide-react'
import { siteConfig } from '../data/memories'

export default function HeroSection({ onStart }) {
  return (
    <section className="hero-section">
      <motion.div
        className="hero-badge"
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, type: 'spring', stiffness: 200 }}
      >
        <motion.span
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ display: 'inline-flex' }}
        >
          <Heart size={14} fill="currentColor" />
        </motion.span>
        <span>{siteConfig.dateRange}</span>
      </motion.div>

      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        {siteConfig.heroTitle}
      </motion.h1>

      <motion.p
        className="hero-subtitle"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {siteConfig.heroSubtitle}
      </motion.p>

      <motion.button
        type="button"
        className="scroll-indicator"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        onClick={onStart}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        whileTap={{ scale: 0.95 }}
      >
        <span>Tap here for our memories</span>
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.button>
    </section>
  )
}
