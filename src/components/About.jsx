import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export default function About() {
  const { isPixel, playSfx } = useTheme()

  return (
    <section id="about" className="section-padding bg-bg-secondary border-t border-border-color">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <motion.p variants={fadeUp} className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
            {isPixel ? '// CHARACTER_BIO' : '// Profile'}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className={`font-bold text-3xl md:text-5xl ${
              isPixel
                ? 'font-pixel text-text-primary drop-shadow-[3px_3px_0_#00ff88]'
                : 'font-syne text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-secondary'
            }`}
          >
            About
          </motion.h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16"
        >
          {/* Left: Bio */}
          <motion.div variants={fadeUp} className="space-y-5">
            <h3 className={`font-semibold text-2xl text-text-primary ${isPixel ? 'font-pixel' : 'font-syne'}`}>
              Professional Summary
            </h3>
            <p className="font-mono text-sm md:text-base text-text-secondary leading-relaxed">
              AI Engineer with hands-on experience building and evaluating tool-using AI agents, RAG pipelines, and LangGraph / MCP-based systems. Proficient in Python, FastAPI, and SQL, with experience developing production applications, RESTful APIs, and PostgreSQL-backed systems.
            </p>
            <p className="font-mono text-sm md:text-base text-text-secondary leading-relaxed">
              Currently an AI Engineer Project Intern at <span className="text-accent font-semibold">Fractal Analytics</span> (Bengaluru), where I build SQL Query Agents and custom evaluation pipelines with <span className="text-text-primary">DeepEval</span> and <span className="text-text-primary">Inspect AI</span> to measure agent quality, faithfulness, and regressions.
            </p>
            <div className="pt-3 flex gap-4 flex-wrap items-center">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  playSfx()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="font-mono text-sm text-accent hover:underline flex items-center gap-2"
              >
                Hire me ↗
              </a>
              <span className="font-mono text-sm text-text-dim">·</span>
              <span className="font-mono text-sm text-accent-green">
                Open to Full-Time AI &amp; Backend Roles
              </span>
            </div>
          </motion.div>

          {/* Right: Stats, Education & Certifications */}
          <motion.div variants={fadeUp} className="space-y-5">
            <h3 className={`font-semibold text-2xl text-text-primary ${isPixel ? 'font-pixel' : 'font-syne'}`}>
              Education &amp; Credentials
            </h3>
            <div
              className={`glass-card p-6 md:p-7 space-y-3 glow-cyan-hover transition-all duration-300 ${
                isPixel ? '' : 'rounded-[1.75rem]'
              }`}
            >
              {[
                { label: 'Current Role', value: 'Project Intern — AI Engineer @ Fractal' },
                { label: 'Degree', value: 'B.Tech in Information Technology' },
                { label: 'University', value: 'KIIT University, Bhubaneswar' },
                { label: 'Duration', value: 'Sep 2022 – Jun 2026' },
                { label: 'CGPA', value: '9.29 / 10' },
                { label: 'Location', value: 'Bengaluru, Karnataka, India' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col sm:flex-row justify-between sm:items-center py-2 border-b border-border-color/40 last:border-0 gap-1.5"
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">{item.label}</span>
                  <span
                    className={`font-mono text-xs md:text-sm font-semibold sm:text-right ${
                      item.label === 'Current Role' ? 'text-accent-green' : 'text-text-primary'
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Certifications & Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div
                className={`flex items-start gap-3 px-4 py-3.5 glass-card ${
                  isPixel ? '' : 'rounded-xl border border-border-color/50'
                }`}
              >
                <div
                  className={`w-8 h-8 bg-accent/10 border border-accent/30 flex items-center justify-center text-accent text-xs font-bold flex-shrink-0 mt-0.5 ${
                    isPixel ? '' : 'rounded'
                  }`}
                >
                  IBM
                </div>
                <div>
                  <p className={`text-xs md:text-sm font-semibold text-text-primary ${isPixel ? 'font-pixel' : 'font-syne'}`}>
                    RAG &amp; Agentic AI Cert
                  </p>
                  <p className="font-mono text-[11px] text-text-secondary mt-0.5">IBM · Sep 2025</p>
                </div>
              </div>

              <div
                className={`flex items-start gap-3 px-4 py-3.5 glass-card ${
                  isPixel ? '' : 'rounded-xl border border-border-color/50'
                }`}
              >
                <div
                  className={`w-8 h-8 bg-accent-purple/10 border border-accent-purple/30 flex items-center justify-center text-accent-purple text-sm flex-shrink-0 mt-0.5 ${
                    isPixel ? '' : 'rounded'
                  }`}
                >
                  <FiAward />
                </div>
                <div>
                  <p className={`text-xs md:text-sm font-semibold text-text-primary ${isPixel ? 'font-pixel' : 'font-syne'}`}>
                    Lumen Hackathon
                  </p>
                  <p className="font-mono text-[11px] text-text-secondary mt-0.5">Runner-up · Nov 2025</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
