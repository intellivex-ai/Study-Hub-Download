import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

const items = [
  { icon: '🧠', text: 'AI Notes Generator' },
  { icon: '⏰', text: 'Smart Reminders' },
  { icon: '📅', text: 'Study Planner' },
  { icon: '📊', text: 'Progress Analytics' },
  { icon: '🎯', text: 'Exam-Focused' },
  { icon: '🔒', text: 'Privacy First' },
  { icon: '⚡', text: 'Offline Ready' },
  { icon: '🚀', text: 'Built for JEE & NEET' },
]

export default function Marquee() {
  const trackRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smoother infinite scroll
      gsap.to(trackRef.current, {
        x: '-50%',
        duration: 40,
        ease: 'none',
        repeat: -1,
      })
    }, trackRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className="relative py-12 overflow-hidden border-y border-white/[0.02] bg-white/[0.01]">
      {/* Heavy fade edges for premium look */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-black via-black/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-black via-black/80 to-transparent z-10 pointer-events-none" />

      <div className="flex gap-8 items-center" ref={trackRef} style={{ width: 'max-content' }}>
        {[...items, ...items, ...items].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex items-center gap-3 px-6 py-3 glass rounded-full flex-shrink-0 cursor-pointer"
          >
            <span className="text-lg drop-shadow-md">{item.icon}</span>
            <span className="text-sm font-semibold text-zinc-300 tracking-wide whitespace-nowrap">{item.text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
