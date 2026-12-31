import { memories } from '../data/memories'
import MemoryCard from './MemoryCard'

export default function TimelineSection() {
  return (
    <section className="timeline-section">
      {memories.map((memory, index) => (
        <MemoryCard key={memory.id} memory={memory} index={index} />
      ))}
    </section>
  )
}
