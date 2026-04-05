import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const screens = [
  {
    id: 'home',
    label: 'Home',
    subtitle: 'Daily Overview',
    color: '#22C55E',
    screenshot: '/Screenshot_20260401-164208.png',
    rotate: -4,
    yOffset: 20,
  },
  {
    id: 'focus',
    label: 'Focus Timer',
    subtitle: 'Stay Focused',
    color: '#06B6D4',
    screenshot: '/Screenshot_20260401-164327.png',
    rotate: 2,
    yOffset: -10,
  },
  {
    id: 'coach-chat',
    label: 'AI Coach',
    subtitle: 'Ask Anything',
    color: '#F59E0B',
    screenshot: '/Screenshot_20260401-164348.png',
    rotate: -2,
    yOffset: 30,
  },
  {
    id: 'stats-main',
    label: 'Stats',
    subtitle: 'Deep Insights',
    color: '#EC4899',
    screenshot: '/Screenshot_20260401-164411.png',
    rotate: 5,
    yOffset: -5,
  },
  {
    id: 'notes',
    label: 'Notes',
    subtitle: 'Smart Notes',
    color: '#22C55E',
    screenshot: '/Screenshot_20260401-164403.png',
    rotate: -3,
    yOffset: 15,
  },
]

function ScreenCard({ screen, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: screen.yOffset }}
      transition={{ duration: 0.8, delay: index * 0.1, type: "spring" }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{
        scale: 1.08,
        y: screen.yOffset - 20,
        rotate: 0,
        zIndex: 50,
      }}
      className="relative flex-shrink-0 cursor-pointer group"
      style={{ zIndex: 10 + index, rotate: `${screen.rotate}deg` }}
    >
      <div
        className="absolute -inset-6 rounded-[48px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-[40px]"
        style={{ background: screen.color }}
      />

      <div
        className="relative overflow-hidden glass-card"
        style={{
          width: '240px',
          aspectRatio: '9/19.5',
          borderRadius: '40px',
          padding: '6px',
        }}
      >
        <div className="relative w-full h-full rounded-[34px] overflow-hidden bg-black border border-white/10">
            <img
            src={screen.screenshot}
            alt={screen.label}
            className="w-full h-full object-cover"
            loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
        </div>
      </div>

      <motion.div
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center opacity-0 group-hover:opacity-100 transition-all duration-300 w-full"
      >
        <p className="text-white font-bold text-sm drop-shadow-md">{screen.label}</p>
        <p className="text-zinc-400 text-xs font-medium">{screen.subtitle}</p>
      </motion.div>
    </motion.div>
  )
}

export default function Screenshots() {
  const trackRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current
      if (!track) return

      const totalWidth = track.scrollWidth - window.innerWidth + 400

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="screenshots" ref={sectionRef} className="overflow-hidden relative bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-black to-black pointer-events-none" />

      <div className="h-screen flex flex-col justify-center">
        <div className="container-max mb-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-5xl lg:text-[64px] tracking-tighter font-extrabold text-white leading-[1.1] mb-6">
              A masterclass in <br/>
              <span className="gradient-primary">visual design.</span>
            </h2>
          </div>
        </div>

        <div className="overflow-visible pl-12 md:pl-[max(48px,calc((100vw-1200px)/2+24px))]">
          <div
            ref={trackRef}
            className="flex items-center gap-12 w-max pb-20 pt-10"
            style={{ paddingRight: '20vw' }}
          >
            {screens.map((screen, i) => (
              <ScreenCard key={screen.id} screen={screen} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
