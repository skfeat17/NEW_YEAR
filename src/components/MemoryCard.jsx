import { motion } from 'framer-motion'

export default function MemoryCard({ memory }) {
  return (
    <div className="memory-screen">
      <motion.article
        className="memory-full-card"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 20,
        }}
      >
        <div className="memory-card-header">
          <span className="memory-date">{memory.date}</span>
        </div>

        <div className="polaroid-image-wrap">
          <img
            src={memory.image}
            alt={memory.title}
            className="polaroid-image"
            loading="lazy"
          />
        </div>

        <div className="memory-story-body">
          <h2 className="memory-title">{memory.title}</h2>
          <p className="memory-description">{memory.description}</p>
        </div>
      </motion.article>
    </div>
  )
}
