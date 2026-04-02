import { useRef, useEffect } from 'react'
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
  const track1Ref = useRef(null)
  const track2Ref = useRef(null)

  useEffect(() => {
    const duration = 30

    gsap.to(track1Ref.current, {
      x: '-50%',
      duration,
      ease: 'none',
      repeat: -1,
    })

    gsap.to(track2Ref.current, {
      x: '0%',
      startAt: { x: '-50%' },
      duration,
      ease: 'none',
      repeat: -1,
    })
  }, [])

  return (
    <div className="relative py-8 overflow-hidden border-y border-white/[0.04]">
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

      <div className="flex gap-6" ref={track1Ref} style={{ width: 'max-content' }}>
        {[...items, ...items].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 px-4 py-2 bg-white/[0.03] border border-white/[0.05] rounded-full flex-shrink-0"
          >
            <span className="text-sm">{item.icon}</span>
            <span className="text-sm font-medium text-[#A1A1AA] whitespace-nowrap">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
