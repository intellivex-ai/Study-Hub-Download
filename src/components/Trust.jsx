import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '2,000+', label: 'Active Students', icon: '👩‍🎓' },
  { value: '50K+', label: 'Notes Generated', icon: '📝' },
  { value: '98%', label: 'Satisfaction Rate', icon: '⭐' },
  { value: '4.9', label: 'App Rating', icon: '🏆' },
]

const credibilityItems = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2L11.2 7.2L17 7.6L13 11.2L14.2 17L9 14L3.8 17L5 11.2L1 7.6L6.8 7.2L9 2Z" stroke="currentColor" strokeWidth="1.3" fill="none"/>
      </svg>
    ),
    title: 'Intellivex AI Research',
    desc: 'Every AI feature is built on rigorous research into how Indian students learn, fail, and ultimately succeed.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="2" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M6 9l2.5 2.5L12 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Privacy First',
    desc: 'Your study data stays yours. We never sell data or use it to train third-party models.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2C5.13 2 2 5.13 2 9s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M9 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Always Improving',
    desc: 'New features ship every 2 weeks based on direct feedback from students preparing for competitive exams.',
  },
]

export default function Trust() {
  const sectionRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        statsRef.current.querySelectorAll('.stat-item'),
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="trust" ref={sectionRef} className="section-py">
      {/* Top border line */}
      <div className="container-max">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-24" />

        {/* Brand statement */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6366F1] mb-4">
              About Intellivex AI
            </p>
            <h2 className="text-4xl lg:text-[56px] font-bold text-white tracking-tighter leading-[1.05] mb-6">
              Not just an app.<br />
              <span className="text-[#A1A1AA]">A study partner.</span>
            </h2>
            <p className="text-[#A1A1AA] text-base leading-relaxed mb-6">
              Intellivex AI was founded with one mission: make world-class AI tools accessible to every student preparing for India's toughest exams — not just those who can afford expensive coaching.
            </p>
            <p className="text-[#A1A1AA] text-base leading-relaxed">
              StudyHub is our flagship product — the result of months of research, user interviews, and relentless iteration with real students just like you.
            </p>

            <div className="mt-8 p-5 bg-[#0A0A0C] border border-white/[0.04] rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_12px_24px_rgba(0,0,0,0.4)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-400">
                  Y
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Yashlok Singh</p>
                  <p className="text-[10px] text-[#A1A1AA]">Founder, Intellivex AI</p>
                </div>
              </div>
              <p className="text-sm text-[#A1A1AA] italic leading-relaxed">
                "I built StudyHub because I struggled to find a tool that actually understood what exam preparation felt like. This is the app I wish I had."
              </p>
            </div>
          </div>

          {/* Credibility items */}
          <div className="space-y-4">
            {credibilityItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex gap-4 p-5 bg-[#0A0A0C] border border-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] rounded-2xl group transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-xl bg-[#6366F1]/10 text-[#6366F1] flex items-center justify-center flex-shrink-0 group-hover:bg-[#6366F1]/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-item p-6 bg-[#0A0A0C] border border-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] rounded-2xl text-center"
            >
              <div className="text-2xl mb-2 grayscale opacity-70 group-hover:grayscale-0 transition-all">{stat.icon}</div>
              <p className="text-3xl lg:text-[40px] font-bold tracking-tighter text-white leading-none mb-2">{stat.value}</p>
              <p className="text-xs text-[#A1A1AA] font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-24" />
      </div>
    </section>
  )
}
