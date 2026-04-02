import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Download } from 'lucide-react'
import DownloadButton from './DownloadButton'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="cta" ref={sectionRef} className="section-py">
      <div className="container-max">
        {/* CTA Card */}
        <div className="relative rounded-3xl overflow-hidden border border-white/[0.06]">
          {/* Clean dark background */}
          <div className="absolute inset-0 bg-[#0A0A0C]" />
          
          {/* Subtle top edge light */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Very faint grid */}
          <div className="absolute inset-0 opacity-[0.015]" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} />

          <div ref={contentRef} className="relative z-10 px-8 py-20 md:px-16 lg:px-24 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-xs font-medium text-[#22C55E]">Free to download — no credit card</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white tracking-tighter leading-[1.05] mb-6 max-w-3xl mx-auto">
              Start studying smarter{' '}
              <span className="text-[#A1A1AA]">today.</span>
            </h2>

            <p className="text-lg text-[#A1A1AA] max-w-lg mx-auto mb-12">
              Join 2,000+ students who transformed their preparation with StudyHub. Available on Android and Windows.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <DownloadButton 
                href="/Study-hub.apk" 
                download="Study-hub.apk" 
              />

              <motion.a
                href="#"
                whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.08)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-8 py-4 bg-white/[0.04] border border-white/[0.08] text-white font-bold rounded-xl transition-all duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 5.5h8.5V14H3V5.5zm9.5 0H21V14h-8.5V5.5zM3 15h8.5v4H3v-4zm9.5 0H21v4h-8.5v-4z"/>
                </svg>
                Download for Windows
              </motion.a>
            </div>

            {/* Trust signals */}
            <div className="mt-10 flex items-center justify-center gap-6 flex-wrap">
              {[
                { icon: '🔒', text: 'End-to-end encrypted' },
                { icon: '⚡', text: 'Offline support' },
                { icon: '🆓', text: 'Free forever plan' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-1.5">
                  <span className="text-sm">{item.icon}</span>
                  <span className="text-xs text-[#A1A1AA]">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
