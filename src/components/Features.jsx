import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    id: 'home',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 9.5L12 4L21 9.5V20H15V14H9V20H3V9.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Your Sanctuary',
    title: 'A home that\nmotivates you.',
    desc: 'Greeted by Kesari AI Coach every session. See your study streak, daily goal ring, and XP — all in one glanceable screen.',
    accent: '#22C55E',
    screenshot: '/Screenshot_20260401-164208.png',
  },
  {
    id: 'focus',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Focus Mode',
    title: 'Pomodoro meets\nDeep Work.',
    desc: 'Choose Pomodoro or Deep Focus. A cinematic timer keeps you locked in — no distractions, just pure flow state.',
    accent: '#6366F1',
    screenshot: '/Screenshot_20260401-164327.png',
  },
  {
    id: 'coach',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 14S9.5 16 12 16S16 14 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="9" cy="10" r="1.5" fill="currentColor"/>
        <circle cx="15" cy="10" r="1.5" fill="currentColor"/>
      </svg>
    ),
    label: 'Kesari AI Coach',
    title: 'Your personal AI\nstudy mentor.',
    desc: 'Ask anything about exams, focus techniques, or study plans. Kesari gives personalized, context-aware coaching every session.',
    accent: '#F59E0B',
    screenshot: '/Screenshot_20260401-164348.png',
  },
]

function FeatureCard({ feature, index }) {
  const isEven = index % 2 === 0
  const cardRef = useRef(null)
  const imageRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  })

  // Parallax effect for the image
  const yImage = useTransform(scrollYProgress, [0, 1], [40, -40])
  const opacityText = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const yText = useTransform(scrollYProgress, [0, 0.3], [50, 0])

  return (
    <div ref={cardRef} className="relative min-h-[80vh] flex items-center py-20">
      <div className={`w-full grid lg:grid-cols-2 gap-16 lg:gap-24 items-center ${isEven ? '' : 'lg:grid-flow-col-dense'}`}>

        {/* Text Content */}
        <motion.div
          style={{ opacity: opacityText, y: yText }}
          className={`flex flex-col ${isEven ? 'lg:col-start-1' : 'lg:col-start-2'}`}
        >
          <div className="inline-flex items-center gap-2 mb-6 w-fit">
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold glass"
              style={{ color: feature.accent, border: `1px solid ${feature.accent}40`, boxShadow: `0 0 20px ${feature.accent}20` }}
            >
              {feature.icon}
              {feature.label}
            </div>
          </div>

          <h3 className="text-4xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 whitespace-pre-line">
            {feature.title}
          </h3>

          <p className="text-zinc-400 text-lg lg:text-xl leading-relaxed mb-8 max-w-md font-medium">
            {feature.desc}
          </p>
        </motion.div>

        {/* Image / Mockup */}
        <div className={`relative flex justify-center perspective-card ${isEven ? 'lg:col-start-2' : 'lg:col-start-1'}`}>
          <motion.div
            style={{ y: yImage }}
            className="relative w-full max-w-[280px]"
          >
            {/* Glow Behind */}
            <div
              className="absolute inset-0 rounded-[40px] blur-[60px] pointer-events-none opacity-50"
              style={{ background: feature.accent }}
            />

            {/* Phone Container */}
            <motion.div
              whileHover={{ scale: 1.05, rotateY: isEven ? -10 : 10, rotateX: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative glass-card overflow-hidden p-2 rounded-[44px] shadow-2xl"
              style={{ transformStyle: 'preserve-3d' }}
            >
               <div className="relative rounded-[36px] overflow-hidden border border-white/10 bg-black">
                  <img
                    src={feature.screenshot}
                    alt={feature.label}
                    className="w-full h-auto block transform-gpu"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
               </div>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </div>
  )
}

export default function Features() {
  const sectionRef = useRef(null)

  return (
    <section id="features" ref={sectionRef} className="section-py relative bg-[#050505]">
      {/* Subtle division line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-max relative z-10">
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl lg:text-[72px] tracking-tighter font-extrabold text-white leading-[1.05] mb-6">
              Built for the way <br/>
              <span className="shimmer-text">you actually study.</span>
            </h2>
            <p className="text-zinc-400 text-xl max-w-2xl mx-auto font-medium">
              No fluff. Each screen is handcrafted for exam aspirants — intuitive, dark, and blazingly fast.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col relative">
           {/* Connecting Line */}
           <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/5 hidden lg:block" />

          {features.map((feature, i) => (
            <FeatureCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
