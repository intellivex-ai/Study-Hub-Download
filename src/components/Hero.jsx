import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ArrowRight, Sparkles } from 'lucide-react'
import DownloadButton from './DownloadButton'

// Updated floating phone mockup with better styling
function FloatingPhone() {
  return (
    <div className="relative z-10 w-full max-w-[280px] lg:max-w-[320px] mx-auto perspective-card">
      {/* Background neon glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/30 to-purple-500/10 blur-[80px] rounded-[40px] scale-105 translate-y-4 pointer-events-none animate-pulse-glow" />

      {/* Phone frame */}
      <div
        className="relative mx-auto overflow-hidden shadow-2xl glass-card border-[rgba(255,255,255,0.1)]"
        style={{
          width: '100%',
          aspectRatio: '9/19.5',
          borderRadius: '44px',
          padding: '8px',
        }}
      >
        <div className="relative w-full h-full rounded-[36px] overflow-hidden bg-black border border-white/10">
            {/* Status bar overlay */}
            <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 pt-3 pb-1 pointer-events-none">
            <span className="text-[11px] text-white font-medium">4:42</span>
            {/* Dynamic Island */}
            <div className="w-[90px] h-[26px] bg-black rounded-full flex items-center justify-center border border-white/5 shadow-inner">
                <div className="w-2 h-2 rounded-full bg-indigo-500/80 mr-2 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
            </div>
            <div className="flex items-center gap-1.5">
                <div className="w-4 h-2.5 border border-white/80 rounded-[3px] relative">
                <div className="absolute inset-[1px] right-[2px] bg-white rounded-[1px]" />
                <div className="absolute -right-[2px] top-1/2 -translate-y-1/2 w-[1.5px] h-1 bg-white/80 rounded-r-sm" />
                </div>
            </div>
            </div>

            {/* Real app screenshot */}
            <img
            src="/Screenshot_20260401-164208.png"
            alt="StudyHub app home screen"
            className="w-full h-full object-cover relative z-10"
            />

            {/* Screen Glare */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent z-20 pointer-events-none" />
        </div>
      </div>

      {/* Floating badge: Streak */}
      <motion.div
        animate={{ y: [0, -12, 0], x: [0, 4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-12 top-24 hidden lg:block z-30"
      >
        <div className="glass px-4 py-2.5 rounded-2xl flex items-center gap-3 shadow-xl">
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(34,197,94,0.3)]">🔥</div>
            <div>
                <p className="text-[10px] text-white/50 font-medium uppercase tracking-wider">Study streak</p>
                <p className="text-sm font-bold text-white">14 days</p>
            </div>
        </div>
      </motion.div>

      {/* Floating badge: AI */}
      <motion.div
        animate={{ y: [0, 15, 0], x: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -right-8 bottom-32 hidden lg:block z-30"
      >
        <div className="glass px-4 py-2.5 rounded-2xl flex items-center gap-3 shadow-xl">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(99,102,241,0.3)]">🧠</div>
            <div>
                <p className="text-[10px] text-white/50 font-medium uppercase tracking-wider">Kesari AI</p>
                <p className="text-sm font-bold text-white">Active</p>
            </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const textContainerRef = useRef(null)
  const badgeRef = useRef(null)
  const mockupRef = useRef(null)

  const { scrollY } = useScroll()
  const yBackground = useTransform(scrollY, [0, 1000], [0, 200])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo(badgeRef.current,
        { y: 30, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8 }
      )

      // Split text reveal
      const words = textContainerRef.current.querySelectorAll('.word-reveal')
      tl.fromTo(words,
        { y: 100, opacity: 0, rotate: 5 },
        { y: 0, opacity: 1, rotate: 0, duration: 1, stagger: 0.1 },
        "-=0.6"
      )

      const subElements = textContainerRef.current.querySelectorAll('.sub-reveal')
      tl.fromTo(subElements,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
        "-=0.6"
      )

      if (mockupRef.current) {
        gsap.fromTo(mockupRef.current,
            { opacity: 0, x: 50, rotateY: 15 },
            { opacity: 1, x: 0, rotateY: 0, duration: 1.5, ease: 'power3.out' },
            "-=1"
        )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative flex items-center pt-24 pb-12 overflow-hidden min-h-[100svh]"
    >
      {/* Dynamic Backgrounds */}
      <motion.div
        style={{ y: yBackground }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full mix-blend-screen" />
      </motion.div>
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      <div className="container-max w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div className="lg:max-w-xl" ref={textContainerRef}>
            {/* Badge */}
            <div ref={badgeRef} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 mb-8 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-semibold text-zinc-300 tracking-wide">
                Powered by <span className="text-white font-bold">Kesari AI</span>
              </span>
            </div>

            {/* Headline */}
            <h1 className="mb-6 tracking-tighter" style={{ perspective: '1000px' }}>
              <div className="overflow-hidden pb-2">
                <span className="word-reveal inline-block text-[56px] lg:text-[84px] font-extrabold text-white leading-[1.05] mr-4">
                  Your
                </span>
                <span className="word-reveal inline-block text-[56px] lg:text-[84px] font-extrabold text-white leading-[1.05] mr-4">
                  AI
                </span>
                <span className="word-reveal inline-block text-[56px] lg:text-[84px] font-extrabold text-white leading-[1.05]">
                  Study
                </span>
              </div>
              <div className="overflow-hidden pb-4">
                <span className="word-reveal inline-block text-[56px] lg:text-[84px] font-extrabold gradient-primary leading-[1.05]">
                  Sanctuary.
                </span>
              </div>
            </h1>

            {/* Subtext */}
            <p className="sub-reveal text-lg lg:text-xl text-zinc-400 leading-relaxed mb-10 max-w-lg font-medium">
              Smart notes, AI coaching, focus timer & spaced reminders — built for JEE, NEET & UPSC aspirants who refuse to settle.
            </p>

            {/* CTA Buttons */}
            <div className="sub-reveal flex flex-col sm:flex-row gap-4 items-center">
              <DownloadButton 
                href="/Study-hub.apk" 
                download="Study-hub.apk" 
                className="w-full sm:w-auto"
              />

              <motion.a
                href="#features"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-[15px] glass border border-white/10 text-white font-semibold rounded-2xl transition-colors duration-300 h-[52px]"
              >
                Explore Features
                <ArrowRight size={16} className="text-zinc-400" />
              </motion.a>
            </div>

            {/* Social proof */}
            <div className="sub-reveal mt-12 flex items-center gap-6 p-4 rounded-2xl glass border-white/5 max-w-fit">
              <div className="flex -space-x-3">
                {['https://i.pravatar.cc/100?img=1', 'https://i.pravatar.cc/100?img=2', 'https://i.pravatar.cc/100?img=3', 'https://i.pravatar.cc/100?img=4'].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="User avatar"
                    className="w-10 h-10 rounded-full border-2 border-black object-cover"
                  />
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-black bg-indigo-600 flex items-center justify-center text-xs font-bold text-white z-10">
                    +2k
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 10 10" fill="#F59E0B">
                      <path d="M5 1l1.2 2.4L9 3.8l-2 1.9.5 2.8L5 7.1 2.5 8.5l.5-2.8-2-1.9 2.8-.4L5 1z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-zinc-400 font-medium">Loved by <span className="text-white">top rankers</span></p>
              </div>
            </div>
          </div>

          {/* Right: Floating Phone Mockup */}
          <div ref={mockupRef} className="flex justify-center lg:justify-end relative" style={{ perspective: '1200px' }}>
             <FloatingPhone />
          </div>
        </div>
      </div>
    </section>
  )
}
