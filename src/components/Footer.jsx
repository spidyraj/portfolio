import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const { isPixel, playSfx } = useTheme()

  const scrollTo = (href) => {
    playSfx()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-bg-primary border-t border-border-color">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <span className={`text-sm font-bold text-text-primary ${isPixel ? 'font-pixel' : 'font-mono'}`}>
              DIVYANSHU RAJ
            </span>
          </div>
          <p className="font-mono text-xs text-text-dim text-center md:text-left">
            © 2026 Divyanshu Raj · AI &amp; Backend Systems Engineer
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {quickLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className={`font-mono text-xs text-text-secondary hover:text-accent transition-colors ${
                isPixel ? 'font-pixel' : ''
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/spidyraj"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSfx()}
            aria-label="GitHub"
            className="p-2 border border-border-color/60 bg-bg-secondary text-text-dim hover:text-accent hover:border-accent transition-colors rounded-lg"
          >
            <FiGithub className="text-base" />
          </a>
          <a
            href="https://linkedin.com/in/divyanshu-raj-227761278"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSfx()}
            aria-label="LinkedIn"
            className="p-2 border border-border-color/60 bg-bg-secondary text-text-dim hover:text-accent hover:border-accent transition-colors rounded-lg"
          >
            <FiLinkedin className="text-base" />
          </a>
          <a
            href="mailto:divyanshu15feb.dr@gmail.com"
            onClick={() => playSfx()}
            aria-label="Email"
            className="p-2 border border-border-color/60 bg-bg-secondary text-text-dim hover:text-accent hover:border-accent transition-colors rounded-lg"
          >
            <FiMail className="text-base" />
          </a>
        </div>
      </div>
    </footer>
  )
}
