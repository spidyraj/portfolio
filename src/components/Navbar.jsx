import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { FiVolume2, FiVolumeX } from 'react-icons/fi'
import { IoGameControllerOutline, IoSparklesOutline } from 'react-icons/io5'
import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'System Design', href: '#system-design' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const { isPixel, toggleTheme, soundEnabled, toggleSound, playSfx } = useTheme()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Track active section in viewport
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const handleNav = (href) => {
    playSfx()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className={`fixed top-0 left-0 right-0 z-[60] origin-left ${
          isPixel
            ? 'h-[3px] bg-accent shadow-[0_0_8px_rgba(0,255,136,0.9)]'
            : 'h-[2px] bg-gradient-to-r from-accent via-accent-purple to-accent shadow-[0_0_10px_rgba(0,229,255,0.8)]'
        }`}
        style={{ scaleX }}
      />

      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isPixel
              ? 'bg-[#040406]/95 border-b-2 border-[#262b3d] shadow-[0_4px_0_#000000]'
              : 'bg-bg-primary/85 backdrop-blur-xl border-b border-border-color/80 shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="/"
            onClick={() => playSfx()}
            className={`font-bold tracking-wider hover:opacity-85 transition-opacity flex items-center gap-2 ${
              isPixel
                ? 'font-pixel text-accent text-base sm:text-lg'
                : 'font-mono text-accent text-lg sm:text-xl'
            }`}
          >
            {isPixel && <span className="inline-block w-2.5 h-2.5 bg-accent animate-pulse" />}
            <span>DIVYANSHU RAJ</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href
              return (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className={`text-xs xl:text-sm px-3 py-1.5 transition-all duration-200 tracking-wide ${
                    isPixel
                      ? `font-pixel border-2 ${
                          isActive
                            ? 'border-accent text-accent bg-accent/10 shadow-[2px_2px_0_#000]'
                            : 'border-transparent text-text-secondary hover:border-accent hover:text-accent hover:bg-accent/10'
                        }`
                      : `font-mono rounded-lg border ${
                          isActive
                            ? 'border-accent/60 text-accent bg-accent/10'
                            : 'border-border-color/40 text-text-secondary hover:border-accent/60 hover:text-accent hover:bg-accent/5'
                        }`
                  }`}
                >
                  {link.label}
                </button>
              )
            })}
          </div>

          {/* Right Controls: Theme Toggle + SFX + Hire Me */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              title={isPixel ? 'Switch to Studio Dark Theme' : 'Switch to 8-Bit Pixel Dark Theme'}
              aria-label="Toggle Pixel Theme"
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                isPixel
                  ? 'font-pixel bg-accent text-[#040406] border-2 border-accent shadow-[3px_3px_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px]'
                  : 'font-mono rounded-lg bg-bg-tertiary/90 border border-border-color text-text-primary hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(0,229,255,0.2)]'
              }`}
            >
              {isPixel ? (
                <>
                  <IoSparklesOutline className="text-sm" />
                  <span className="hidden sm:inline">STUDIO</span>
                </>
              ) : (
                <>
                  <IoGameControllerOutline className="text-sm text-accent" />
                  <span className="hidden sm:inline">PIXEL</span>
                </>
              )}
            </button>

            {isPixel && (
              <button
                onClick={toggleSound}
                title={soundEnabled ? 'Mute 8-bit SFX' : 'Enable 8-bit SFX'}
                aria-label="Toggle 8-bit sound effects"
                className="p-2 border-2 border-[#262b3d] bg-[#08090e] text-accent hover:border-accent transition-colors shadow-[2px_2px_0_#000]"
              >
                {soundEnabled ? <FiVolume2 size={14} /> : <FiVolumeX size={14} className="text-text-dim" />}
              </button>
            )}

            <button
              onClick={() => handleNav('#contact')}
              className={`hidden md:block text-xs xl:text-sm px-4 py-1.5 transition-all duration-200 tracking-wide ${
                isPixel
                  ? 'font-pixel pixel-btn bg-[#08090e] text-accent hover:bg-accent hover:text-[#040406]'
                  : 'font-mono border border-accent text-accent rounded-lg hover:bg-accent hover:text-bg-primary hover:shadow-[0_0_18px_rgba(0,229,255,0.35)]'
              }`}
            >
              {isPixel ? 'HIRE_ME ↗' : 'Hire Me ↗'}
            </button>

            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              onClick={() => {
                playSfx()
                setMenuOpen(!menuOpen)
              }}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span className={`block w-6 h-0.5 bg-text-primary transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-text-primary transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-text-primary transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-bg-primary/95 backdrop-blur-lg flex flex-col items-center justify-center gap-5"
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className={`text-2xl sm:text-3xl font-bold px-6 py-2 transition-all ${
                  activeSection === link.href ? 'text-accent' : 'text-text-primary hover:text-accent'
                } ${
                  isPixel ? 'font-pixel border-2 border-transparent hover:border-accent' : 'font-syne rounded-xl hover:bg-white/5'
                }`}
              >
                {isPixel ? `> ${link.label}` : link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#contact')}
              className={`text-sm px-8 py-3 mt-4 transition-all ${
                isPixel
                  ? 'font-pixel pixel-btn bg-accent text-[#040406]'
                  : 'font-mono border border-accent text-accent rounded-lg hover:bg-accent hover:text-bg-primary'
              }`}
            >
              Hire Me ↗
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
