import { motion } from 'framer-motion'
import { Heart, Flower, Flower2, Sparkles } from 'lucide-react'

const items = [
  { id: 1, type: 'heart', left: '6%', size: 20, duration: 11, delay: 0 },
  { id: 2, type: 'flower', left: '16%', size: 22, duration: 14, delay: 1.5 },
  { id: 3, type: 'sparkle', left: '26%', size: 16, duration: 12, delay: 3 },
  { id: 4, type: 'flower2', left: '38%', size: 20, duration: 13, delay: 0.8 },
  { id: 5, type: 'heart', left: '50%', size: 18, duration: 10, delay: 2.2 },
  { id: 6, type: 'flower', left: '62%', size: 22, duration: 15, delay: 4 },
  { id: 7, type: 'flower2', left: '74%', size: 19, duration: 12, delay: 1.2 },
  { id: 8, type: 'heart', left: '84%', size: 20, duration: 11, delay: 3.5 },
  { id: 9, type: 'sparkle', left: '92%', size: 18, duration: 13, delay: 2.5 },
]

export default function FloatingDecor() {
  return (
    <div className="floating-decor" aria-hidden="true">
      {items.map((item) => (
        <motion.div
          key={item.id}
          style={{
            position: 'absolute',
            left: item.left,
            bottom: '-40px',
            color:
              item.type === 'heart' || item.type === 'flower'
                ? 'var(--accent-rose)'
                : 'var(--accent-gold)',
            opacity: 0.32,
          }}
          animate={{
            y: [0, -1100],
            x: [0, 26, -26, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.4, 0.4, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {item.type === 'heart' && <Heart size={item.size} fill="currentColor" />}
          {item.type === 'flower' && <Flower size={item.size} />}
          {item.type === 'flower2' && <Flower2 size={item.size} />}
          {item.type === 'sparkle' && <Sparkles size={item.size} />}
        </motion.div>
      ))}
    </div>
  )
}
