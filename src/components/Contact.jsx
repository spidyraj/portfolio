import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiLinkedin, FiGithub, FiPhone } from 'react-icons/fi'
import emailjs from '@emailjs/browser'
import { useTheme } from '../context/ThemeContext'

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const contactLinks = [
  { icon: FiMail, label: 'divyanshu15feb.dr@gmail.com', href: 'mailto:divyanshu15feb.dr@gmail.com' },
  { icon: FiLinkedin, label: 'linkedin.com/in/divyanshu-raj-227761278', href: 'https://linkedin.com/in/divyanshu-raj-227761278' },
  { icon: FiGithub, label: 'github.com/spidyraj', href: 'https://github.com/spidyraj' },
  { icon: FiPhone, label: '+91 6203024049', href: 'tel:+916203024049' },
]

export default function Contact() {
  const { isPixel, playSfx } = useTheme()
  const formRef = useRef()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    playSfx()
    setLoading(true)

    emailjs
      .sendForm(
        'service_tk549tl',
        'template_yvif9ab',
        formRef.current,
        'sfWtsvcWmxtd2FPxo'
      )
      .then(
        () => {
          setLoading(false)
          setSubmitted(true)
        },
        () => {
          setLoading(false)
          alert('Failed to send message. Please try again.')
        }
      )
  }

  return (
    <section id="contact" className="section-padding bg-bg-secondary border-t border-border-color">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-7"
          >
            <motion.p variants={fadeUp} className="font-mono text-xs text-accent uppercase tracking-widest">
              {isPixel ? '// SEND_TRANSMISSION' : '// Get In Touch'}
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className={`font-bold text-4xl md:text-5xl text-text-primary leading-tight ${
                isPixel ? 'font-pixel drop-shadow-[3px_3px_0_#00ff88]' : 'font-syne'
              }`}
            >
              Let&apos;s work
              <br />
              <span
                className={
                  isPixel
                    ? 'text-accent'
                    : 'text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-purple'
                }
              >
                together.
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="font-mono text-sm text-text-secondary leading-relaxed max-w-md">
              Open to <span className="text-accent font-semibold">AI Engineer &amp; Backend SDE roles</span>.
              I respond to all serious enquiries within 24 hours.
              Whether it&apos;s a full-time opportunity or an interesting technical collaboration — drop a message.
            </motion.p>

            <motion.div variants={stagger} className="space-y-3.5">
              {contactLinks.map((link) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={link.label}
                    variants={fadeUp}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playSfx()}
                    className="flex items-center gap-3 group"
                  >
                    <Icon className="text-text-dim group-hover:text-accent transition-colors text-sm flex-shrink-0" />
                    <span className="font-mono text-xs text-text-secondary group-hover:text-text-primary transition-colors truncate">
                      {link.label}
                    </span>
                  </motion.a>
                )
              })}
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className={`glass-card glow-cyan-hover transition-all duration-300 p-7 md:p-10 ${
              isPixel ? '' : 'rounded-[1.75rem]'
            }`}
          >
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <div className="text-3xl">✅</div>
                <p className={`font-semibold text-text-primary text-lg ${isPixel ? 'font-pixel' : 'font-syne'}`}>
                  Message Sent!
                </p>
                <p className="font-mono text-sm text-text-secondary">
                  Thanks! I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => {
                    playSfx()
                    setSubmitted(false)
                    setForm({ name: '', email: '', message: '' })
                  }}
                  className="font-mono text-xs text-accent hover:underline mt-4 block mx-auto"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-accent uppercase tracking-widest">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full bg-bg-secondary/60 border border-border-color px-4 py-3 font-mono text-sm text-text-primary placeholder-text-dim outline-none focus:border-accent transition-all ${
                      isPixel ? '' : 'rounded-xl focus:shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-accent uppercase tracking-widest">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`w-full bg-bg-secondary/60 border border-border-color px-4 py-3 font-mono text-sm text-text-primary placeholder-text-dim outline-none focus:border-accent transition-all ${
                      isPixel ? '' : 'rounded-xl focus:shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-accent uppercase tracking-widest">Message</label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="What's on your mind?"
                    rows={5}
                    className={`w-full bg-bg-secondary/60 border border-border-color px-4 py-3 font-mono text-sm text-text-primary placeholder-text-dim outline-none focus:border-accent transition-all resize-none ${
                      isPixel ? '' : 'rounded-xl focus:shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 text-sm font-bold transition-all disabled:opacity-60 ${
                    isPixel
                      ? 'font-pixel pixel-btn bg-accent text-[#040406]'
                      : 'font-mono rounded-xl bg-gradient-to-r from-accent to-accent-purple text-bg-primary hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]'
                  }`}
                >
                  {loading ? 'Sending...' : isPixel ? '▶ SEND_MESSAGE' : 'Send Message →'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
