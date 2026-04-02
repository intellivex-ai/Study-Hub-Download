import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const screens = [
  {
    id: 'home',
    label: 'Home',
    subtitle: 'Your Sanctuary',
    color: '#22C55E',
    screenshot: '/Screenshot_20260401-164208.png',
    rotate: -4,
    zOffset: 0,
  },
  {
    id: 'ai-coach',
    label: 'Kesari AI',
    subtitle: 'Live Analysis',
    color: '#F59E0B',
    screenshot: '/Screenshot_20260401-164239.png',
    rotate: 2,
    zOffset: 20,
  },
  {
    id: 'daily-goals',
    label: 'Daily Goal',
    subtitle: 'Track Progress',
    color: '#6366F1',
    screenshot: '/Screenshot_20260401-164251.png',
    rotate: -3,
    zOffset: 10,
  },
  {
    id: 'missions',
    label: 'Missions',
    subtitle: 'Earn XP',
    color: '#EC4899',
    screenshot: '/Screenshot_20260401-164306.png',
    rotate: 3,
    zOffset: 5,
  },
  {
    id: 'focus',
    label: 'Focus Timer',
    subtitle: 'Stay Focused',
    color: '#06B6D4',
    screenshot: '/Screenshot_20260401-164327.png',
    rotate: -2,
    zOffset: 15,
  },
  {
    id: 'coach-chat',
    label: 'AI Coach',
    subtitle: 'Ask Anything',
    color: '#F59E0B',
    screenshot: '/Screenshot_20260401-164348.png',
    rotate: 4,
    zOffset: 8,
  },
  {
    id: 'stats-main',
    label: 'Stats',
    subtitle: 'Deep Insights',
    color: '#EC4899',
    screenshot: '/Screenshot_20260401-164411.png',
    rotate: -1,
    zOffset: 12,
  },
  {
    id: 'notes',
    label: 'Notes',
    subtitle: 'Smart Notes',
    color: '#22C55E',
    screenshot: '/Screenshot_20260401-164403.png',
    rotate: 3,
    zOffset: 6,
  },
  {
    id: 'weekly-focus',
    label: 'Weekly Focus',
    subtitle: 'Consistency',
    color: '#6366F1',
    screenshot: '/Screenshot_20260401-164422.png',
    rotate: -3,
    zOffset: 18,
  },
  {
    id: 'scheduler',
    label: 'Scheduler',
    subtitle: 'Plan Ahead',
    color: '#A855F7',
    screenshot: '/Screenshot_20260401-164434.png',
    rotate: 2,
    zOffset: 9,
  },
  {
    id: 'settings',
    label: 'Settings',
    subtitle: 'Your Control',
    color: '#F59E0B',
    screenshot: '/Screenshot_20260401-164444.png',
    rotate: -2,
    zOffset: 10,
  },
  {
    id: 'focus-settings',
    label: 'Focus & Block',
    subtitle: 'No Distractions',
    color: '#06B6D4',
    screenshot: '/Screenshot_20260401-164503.png',
    rotate: 3,
    zOffset: 14,
  },
  {
    id: 'blocked-apps',
    label: 'App Blocker',
    subtitle: 'Deep Work',
    color: '#EC4899',
    screenshot: '/Screenshot_20260401-164512.png',
    rotate: -4,
    zOffset: 7,
  },
]

// Layered depth card component
function ScreenCard({ screen, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: screen.rotate * 0.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: screen.rotate }}
      transition={{ duration: 0.7, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: '-100px' }}
      whileHover={{
        scale: 1.06,
        rotate: 0,
        y: -16,
        transition: { duration: 0.35, ease: 'easeOut' },
      }}
      className="relative flex-shrink-0 cursor-pointer group"
      style={{ zIndex: screens.length - index + (screen.zOffset / 5 | 0) }}
    >
      {/* Removed generic neon glow for a subtle premium backlight */}
      <div
        className="absolute -inset-4 rounded-[44px] opacity-0 group-hover:opacity-100 transition-duration-500 pointer-events-none"
        style={{
          boxShadow: `0 0 80px ${screen.color}15`,
        }}
      />

      {/* Phone frame */}
      <div
        className="relative overflow-hidden"
        style={{
          width: '185px',
          borderRadius: '38px',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: `0 32px 64px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.02), inset 0 1px 1px rgba(255,255,255,0.1)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={screen.screenshot}
          alt={screen.label}
          className="w-full block"
          loading="lazy"
        />

        {/* Glare overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(140deg, rgba(255,255,255,0.07) 0%, transparent 45%)',
            borderRadius: '38px',
          }}
        />
      </div>

      {/* Label chip below */}
      <div className="mt-4 text-center">
        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold"
          style={{ background: `${screen.color}15`, color: screen.color, border: `1px solid ${screen.color}25` }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: screen.color }} />
          {screen.label}
        </div>
        <p className="text-[9px] text-white/30 mt-1">{screen.subtitle}</p>
      </div>

      {/* Zoom-in detail on hover */}
      <motion.div
        className="absolute -top-3 -right-3 w-12 h-12 rounded-full overflow-hidden border-2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none"
        style={{
          borderColor: screen.color,
          boxShadow: `0 0 20px ${screen.color}40`,
          background: '#0A0A0A',
        }}
      >
        <img
          src={screen.screenshot}
          alt="zoom"
          className="w-full block"
          style={{ transform: 'scale(3) translate(-20%, -10%)', transformOrigin: 'top left' }}
        />
      </motion.div>
    </motion.div>
  )
}

export default function Screenshots() {
  const trackRef = useRef(null)
  const sectionRef = useRef(null)
  const headingRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current
      if (!track) return

      const totalWidth = track.scrollWidth - track.parentElement.offsetWidth

      // Horizontal scroll via ScrollTrigger
      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalWidth + 300}`,
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      })

      // Heading entrance
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="screenshots" ref={sectionRef} className="overflow-hidden relative">
      {/* Reduced background atmosphere */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.03) 0%, transparent 60%)',
      }} />

      <div className="sticky top-0 h-screen flex flex-col justify-center">
        {/* Heading */}
        <div ref={headingRef} className="container-max mb-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#6366F1] mb-3">
                Full App Showcase
              </p>
              <h2 className="text-4xl lg:text-[56px] tracking-tighter font-bold text-white leading-[1.05]">
                Every screen,<br />
                <span className="text-[#A1A1AA]">crafted with intent.</span>
              </h2>
            </div>
            <div className="hidden md:flex items-center gap-2 text-[#A1A1AA] text-sm">
              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: i === 0 ? '#6366F1' : 'rgba(255,255,255,0.2)' }} />
                ))}
              </div>
              Scroll to explore →
            </div>
          </div>

          {/* Progress indicator */}
          <div className="mt-6 h-px bg-white/[0.06] rounded-full overflow-hidden max-w-xs">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #6366F1, #8B5CF6)' }}
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              transition={{ duration: 8, ease: 'linear' }}
              viewport={{ once: true }}
            />
          </div>
        </div>

        {/* Horizontal scroll carousel */}
        <div className="overflow-hidden pl-6 md:pl-[max(24px,calc((100vw-1200px)/2+24px))]">
          <div
            ref={trackRef}
            className="flex items-end gap-6 w-max"
            style={{ paddingRight: '10vw', paddingBottom: '20px' }}
          >
            {screens.map((screen, i) => (
              <ScreenCard key={screen.id} screen={screen} index={i} />
            ))}

            {/* End CTA card */}
            <div
              className="flex-shrink-0 flex flex-col items-center justify-center gap-5 px-8"
              style={{ width: '220px', height: '400px' }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)' }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" fill="#6366F1"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-white mb-1">Ready to start?</p>
                <p className="text-[11px] text-white/40 mb-5">Join 2,000+ students already on StudyHub</p>
                <a
                  href="#cta"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white tracking-tight transition-all"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)',
                  }}
                >
                  Download Free
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Fade-out gradients on sides */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10"
          style={{ background: 'linear-gradient(to right, #0A0A0A, transparent)' }} />
      </div>
    </section>
  )
}
