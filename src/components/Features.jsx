import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    id: 'home',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M3 9.5L11 3L19 9.5V19H14V14H8V19H3V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Your Sanctuary',
    title: 'A home that\nmotivates you',
    desc: 'Greeted by Kesari AI Coach every session. See your study streak, daily goal ring, and XP — all in one glanceable screen.',
    accent: '#22C55E',
    screenshot: '/Screenshot_20260401-164208.png',
    tag: 'Home',
  },
  {
    id: 'focus',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M11 7v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Focus Mode',
    title: 'Pomodoro meets\nDeep Work',
    desc: 'Choose Pomodoro or Deep Focus. A cinematic timer keeps you locked in — no distractions, just pure flow state.',
    accent: '#6366F1',
    screenshot: '/Screenshot_20260401-164327.png',
    tag: 'Focus',
  },
  {
    id: 'coach',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2C6.03 2 2 6.03 2 11s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 12s1 2 3 2 3-2 3-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="8.5" cy="9.5" r="0.8" fill="currentColor"/>
        <circle cx="13.5" cy="9.5" r="0.8" fill="currentColor"/>
      </svg>
    ),
    label: 'Kesari AI Coach',
    title: 'Your personal AI\nstudy mentor',
    desc: 'Ask anything about exams, focus techniques, or study plans. Kesari gives personalized, context-aware coaching every session.',
    accent: '#F59E0B',
    screenshot: '/Screenshot_20260401-164348.png',
    tag: 'Coach',
  },
  {
    id: 'stats',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M3 17l4-5 3 3 3-6 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 19h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Deep Stats',
    title: 'Cognitive insights\nthat drive growth',
    desc: 'Sessions, focus scores, weekly hours, XP earned — beautiful analytics that reveal exactly how your mind works.',
    accent: '#EC4899',
    screenshot: '/Screenshot_20260401-164411.png',
    tag: 'Stats',
  },
]

function FeatureItem({ feature, index }) {
  const cardRef = useRef(null)
  const imageRef = useRef(null)
  const textRef = useRef(null)
  const isEven = index % 2 === 0

  useEffect(() => {
    const ctx = gsap.context(() => {
      const from = isEven ? { x: -60, opacity: 0 } : { x: 60, opacity: 0 }
      gsap.fromTo(textRef.current, from, {
        x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      })
      gsap.fromTo(imageRef.current,
        { scale: 0.9, opacity: 0, rotateY: isEven ? 8 : -8 },
        {
          scale: 1, opacity: 1, rotateY: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      )
    }, cardRef)
    return () => ctx.revert()
  }, [isEven])

  return (
    <div
      ref={cardRef}
      className="feature-row grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
      style={{ direction: isEven ? 'ltr' : 'rtl' }}
    >
      {/* Text side */}
      <div ref={textRef} style={{ direction: 'ltr' }} className="flex flex-col justify-center">
        {/* Label pill */}
        <div className="inline-flex items-center gap-2 mb-6 w-fit">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{ background: `${feature.accent}15`, color: feature.accent, border: `1px solid ${feature.accent}25` }}
          >
            <span style={{ color: feature.accent }}>{feature.icon}</span>
            {feature.label}
          </div>
          {feature.tag && (
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: `${feature.accent}20`, color: feature.accent }}
            >
              {feature.tag}
            </span>
          )}
        </div>

        <h3 className="text-3xl lg:text-[40px] font-bold text-white tracking-tighter leading-[1.05] mb-5 whitespace-pre-line">
          {feature.title}
        </h3>

        <p className="text-[#A1A1AA] text-base leading-relaxed mb-8 max-w-sm">
          {feature.desc}
        </p>

        {/* Divider line with glow */}
        <div
          className="h-px w-24"
          style={{ background: `linear-gradient(90deg, ${feature.accent}, transparent)` }}
        />
      </div>

      {/* Screenshot side */}
      <div
        ref={imageRef}
        style={{ direction: 'ltr', perspective: '1000px' }}
        className="flex justify-center"
      >
        <motion.div
          whileHover={{
            scale: 1.03,
            rotateY: isEven ? -3 : 3,
            rotateX: -2,
          }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Neon glow ring */}
          <div
            className="absolute inset-0 rounded-[40px] pointer-events-none"
            style={{
              boxShadow: `0 0 60px ${feature.accent}20, 0 0 120px ${feature.accent}08`,
              transform: 'scale(1.02)',
            }}
          />

          {/* Phone frame */}
          <div
            className="relative overflow-hidden"
            style={{
              width: '200px',
              borderRadius: '36px',
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: `0 40px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.02), inset 0 1px 1px rgba(255,255,255,0.1)`,
            }}
          >
            <img
              src={feature.screenshot}
              alt={feature.label}
              className="w-full block"
            />

            {/* Subtle screen glare */}
            <div
              className="absolute inset-0 pointer-events-none rounded-[36px]"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%)',
              }}
            />
          </div>

          {/* UI zoom detail chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
            className="absolute -bottom-4 -right-4"
            style={{
              background: 'rgba(10,10,12,0.8)',
              backdropFilter: 'blur(20px)',
              border: `1px solid rgba(255,255,255,0.06)`,
              borderRadius: '12px',
              padding: '8px 12px',
              boxShadow: `inset 0 1px 1px rgba(255,255,255,0.08), 0 12px 32px rgba(0,0,0,0.8)`,
            }}
          >
            <p className="text-[9px] text-white/40">Powered by</p>
            <p className="text-[10px] font-bold" style={{ color: feature.accent }}>Kesari AI ✨</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default function Features() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="section-py relative overflow-hidden">
      {/* Background accent - reduced opacity */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-indigo-500 opacity-[0.02] blur-[100px] rounded-full pointer-events-none" />

      <div className="container-max">
        {/* Section heading */}
        <div ref={headingRef} className="mb-20 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-4 opacity-80">
            Every screen matters
          </p>
          <h2 className="text-4xl lg:text-[56px] tracking-tighter font-bold text-white leading-[1.05] mb-5">
            Built for the way<br />
            <span className="text-[#A1A1AA]">you actually study.</span>
          </h2>
          <p className="text-[#A1A1AA] text-base leading-relaxed max-w-lg">
            No fluff. Each screen is handcrafted for exam aspirants — intuitive, dark, and fast.
          </p>
        </div>

        {/* Feature rows */}
        <div className="flex flex-col gap-28">
          {features.map((feature, i) => (
            <FeatureItem key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
