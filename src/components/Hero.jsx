import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ArrowRight } from 'lucide-react'
import DownloadButton from './DownloadButton'

const StudyHubLogo = ({ size = 56 }) => (
  <img 
    src="/logo.png" 
    alt="StudyHub Logo" 
    style={{ width: size, height: size }} 
    className="object-contain rounded-xl shadow-sm"
  />
)

const FloatingPhone = () => {
  return (
    <div className="relative w-full max-w-[340px] mx-auto">
      {/* Subtle edge-lighting glow instead of massive blobs */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/20 to-transparent blur-[80px] rounded-[40px] scale-95 translate-y-4 pointer-events-none" />

      {/* Phone frame */}
      <div
        className="relative mx-auto overflow-hidden shadow-2xl"
        style={{
          width: '240px',
          borderRadius: '40px',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1), 0 40px 80px rgba(0,0,0,0.8), 0 0 60px rgba(99,102,241,0.08)',
        }}
      >
        {/* Status bar overlay */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-5 pt-3 pb-1 pointer-events-none">
          <span className="text-[10px] text-white/60 font-medium">4:42</span>
          <div className="w-20 h-5 bg-black rounded-full flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#6366F1]" />
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-2.5 border border-white/30 rounded-sm relative">
              <div className="absolute inset-0.5 right-auto w-2/3 bg-[#22C55E] rounded-sm" />
            </div>
          </div>
        </div>

        {/* Real app screenshot */}
        <img
          src="/Screenshot_20260401-164208.png"
          alt="StudyHub app home screen"
          className="w-full block"
          style={{ display: 'block' }}
        />
      </div>

      {/* Floating badge: Streak */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-6 top-16 hidden lg:block"
        style={{
          background: 'rgba(12,12,14,0.7)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.04)',
          borderRadius: '12px',
          padding: '8px 12px',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05), 0 12px 32px rgba(0,0,0,0.6)',
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#22C55E]/15 flex items-center justify-center text-sm">🔥</div>
          <div>
            <p className="text-[9px] text-white/40">Study streak</p>
            <p className="text-[11px] font-bold text-white">14 days</p>
          </div>
        </div>
      </motion.div>

      {/* Floating badge: AI */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute -right-6 bottom-28 hidden lg:block"
        style={{
          background: 'rgba(12,12,14,0.7)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.04)',
          borderRadius: '12px',
          padding: '8px 12px',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05), 0 12px 32px rgba(0,0,0,0.6)',
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#6366F1]/15 flex items-center justify-center text-sm">🧠</div>
          <div>
            <p className="text-[9px] text-white/40">Kesari AI Coach</p>
            <p className="text-[11px] font-bold text-white">Live & Active</p>
          </div>
        </div>
      </motion.div>

      {/* Floating badge: XP */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        className="absolute -right-4 top-32 hidden lg:block"
        style={{
          background: 'rgba(12,12,14,0.7)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(245,158,11,0.1)',
          borderRadius: '12px',
          padding: '8px 12px',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05), 0 12px 32px rgba(0,0,0,0.6)',
        }}
      >
        <div className="flex items-center gap-2">
          <div className="text-sm">⭐</div>
          <div>
            <p className="text-[9px] text-white/40">XP earned</p>
            <p className="text-[11px] font-bold text-[#F59E0B]">+240 XP</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const headlineRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const badgeRef = useRef(null)
  const mockupRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(badgeRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .fromTo(
          headlineRef.current.querySelectorAll('.headline-line'),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
          '-=0.3'
        )
        .fromTo(subRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
        .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.3')

      // Subtle continuous float on mockup
      if (mockupRef.current) {
        gsap.to(mockupRef.current, {
          y: -12,
          duration: 4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative flex items-center pt-16 overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* Premium minimal background top-glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500 opacity-[0.03] blur-[100px] rounded-[100%] pointer-events-none" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.018]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
        backgroundSize: '48px 48px'
      }} />

      <div className="container-max w-full section-py">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className="lg:max-w-lg">
            {/* Badge */}
            <div ref={badgeRef} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.04] bg-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-[#818CF8] animate-pulse" />
              <span className="text-xs font-semibold text-[#A1A1AA] tracking-wide">Powered by <span className="text-white">Kesari AI Coach</span></span>
            </div>

            {/* Headline */}
            <h1 ref={headlineRef} className="mb-6 tracking-tighter overflow-hidden">
              <span className="headline-line block text-5xl lg:text-[72px] font-bold text-white leading-[1.02]">
                Your AI Study
              </span>
              <span className="headline-line block text-5xl lg:text-[72px] font-bold leading-[1.02]">
                <span className="gradient-primary">Sanctuary.</span>
              </span>
            </h1>

            {/* Subtext */}
            <p ref={subRef} className="text-lg text-[#A1A1AA] leading-relaxed mb-10 max-w-md">
              Smart notes, AI coaching, focus timer & spaced reminders — built for JEE, NEET & UPSC aspirants who refuse to settle.
            </p>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3">
              <DownloadButton 
                href="/Study-hub.apk" 
                download="Study-hub.apk" 
              />

              <motion.a
                href="#features"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white/[0.04] hover:bg-white/[0.06] border border-white/[0.04] text-white font-semibold rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-200 text-sm"
              >
                Explore Features
                <ArrowRight size={14} className="text-[#A1A1AA]" />
              </motion.a>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {['#6366F1', '#22C55E', '#F59E0B', '#EC4899', '#06B6D4'].map((color, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full border-2 border-[#0A0A0A] flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ background: color }}
                  >
                    {['Y', 'A', 'R', 'S', 'K'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="10" height="10" viewBox="0 0 10 10" fill="#F59E0B">
                      <path d="M5 1l1.2 2.4L9 3.8l-2 1.9.5 2.8L5 7.1 2.5 8.5l.5-2.8-2-1.9 2.8-.4L5 1z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-[11px] text-[#A1A1AA]">Loved by <span className="text-white font-medium">2,000+</span> students</p>
              </div>
            </div>
          </div>

          {/* Right: Floating Phone Mockup */}
          <motion.div
            ref={mockupRef}
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <FloatingPhone />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
