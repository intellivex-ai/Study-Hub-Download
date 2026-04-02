import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'About', href: '#trust' },
]

// StudyHub Logo from user image
const StudyHubLogo = () => (
  <img src="/logo.png" alt="StudyHub Logo" className="w-[88px] h-[88px] object-contain rounded-lg shadow-sm" />
)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-[#0A0A0C]/90 backdrop-blur-xl border-b border-white/[0.04]'
          : 'bg-transparent'
        }`}
    >
      <div className="container-max">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ scale: 1.08, rotate: 3 }}
              transition={{ duration: 0.2 }}
            >
              <StudyHubLogo />
            </motion.div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tighter text-white">
                Study<span className="text-indigo-400">Hub</span>
              </span>
              <span className="text-[9px] font-semibold tracking-[0.15em] uppercase text-indigo-400/70">
                Focus · Learn · Grow
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[#A1A1AA] hover:text-white transition-colors duration-200 font-medium relative group"
              >
                {link.label}
                <span
                  className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300 rounded-full"
                  style={{ background: 'linear-gradient(90deg, #6366F1, #8B5CF6)' }}
                />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.a
              href="#cta"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-4 py-2 text-white text-sm font-semibold tracking-tight rounded-lg transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)',
              }}
            >
              <Download size={13} />
              Download
            </motion.a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-[#A1A1AA] hover:text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0A0A0C]/95 backdrop-blur-xl border-b border-white/[0.04]"
          >
            <div className="container-max py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-[#A1A1AA] hover:text-white transition-colors py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#cta"
                className="flex items-center gap-2 px-4 py-2.5 text-white text-sm font-semibold tracking-tight rounded-lg text-center justify-center border border-white/[0.08]"
                style={{ 
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))',
                  boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)'
                }}
                onClick={() => setMenuOpen(false)}
              >
                <Download size={14} />
                Download Free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
