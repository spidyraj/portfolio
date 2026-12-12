import { motion } from 'framer-motion'
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const experiences = [
  {
    company: 'Fractal Analytics',
    location: 'Bengaluru, India',
    role: 'Project Intern — AI Engineer',
    period: 'Jun 2026 – Present',
    highlights: [
      'Built tool-using AI agents, including a SQL Query Agent, and developed the tools these agents call for enterprise AI applications.',
      'Developed an internal AI evaluation platform using Inspect AI, DocBench, and SpreadBench to benchmark the performance, reliability, and quality of enterprise AI applications and agents.',
      'Wrote custom DeepEval metrics to evaluate SQL generation accuracy, query execution correctness, and response quality.',
      'Built RAG evaluation workflows to measure retrieval quality, response accuracy, faithfulness, and overall agent performance.',
      'Ran benchmark-driven regression evaluations to identify model and agent weaknesses, collaborating with engineering teams to analyze failure patterns and improve reliability.',
      'Contributed to the development of a production application in a collaborative team environment.',
    ],
    tags: ['Python', 'LangGraph', 'MCP', 'DeepEval', 'Inspect AI', 'SQL', 'RAG Evaluation'],
  },
]

export default function Experience() {
  const { isPixel } = useTheme()

  return (
    <section id="experience" className="section-padding bg-bg-primary border-t border-border-color">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <motion.p variants={fadeUp} className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
            {isPixel ? '// GUILD_HISTORY' : '// Work Experience'}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className={`font-bold text-3xl md:text-5xl ${
              isPixel
                ? 'font-pixel text-text-primary drop-shadow-[3px_3px_0_#00ff88]'
                : 'font-syne text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-secondary'
            }`}
          >
            Experience
          </motion.h2>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <motion.div
              key={exp.company}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`glass-card p-6 md:p-8 relative overflow-hidden ${
                isPixel ? '' : 'rounded-[1.75rem] border border-border-color/60 glow-cyan-hover transition-all duration-300'
              }`}
            >
              {/* Top header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-color/60 pb-5 mb-6">
                <div>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span
                      className={`p-2 bg-bg-tertiary border border-border-color text-accent ${
                        isPixel ? 'shadow-[2px_2px_0_#000]' : 'rounded-lg'
                      }`}
                    >
                      <FiBriefcase size={16} />
                    </span>
                    <h3 className={`text-xl md:text-2xl font-bold text-text-primary ${isPixel ? 'font-pixel' : 'font-syne'}`}>
                      {exp.role}
                    </h3>
                  </div>
                  <p className="font-mono text-sm text-accent font-semibold">{exp.company}</p>
                </div>

                <div className="flex flex-wrap gap-3 font-mono text-xs text-text-secondary">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 bg-bg-tertiary border border-border-color ${
                      isPixel ? 'shadow-[2px_2px_0_#000]' : 'rounded-lg'
                    }`}
                  >
                    <FiCalendar className="text-accent" />
                    {exp.period}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 bg-bg-tertiary border border-border-color ${
                      isPixel ? 'shadow-[2px_2px_0_#000]' : 'rounded-lg'
                    }`}
                  >
                    <FiMapPin className="text-accent-purple" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Bullet points */}
              <ul className="space-y-3 mb-6">
                {exp.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 font-mono text-xs md:text-sm text-text-secondary leading-relaxed">
                    <span className="text-accent mt-1 flex-shrink-0">{isPixel ? '▸' : '→'}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`font-mono text-xs px-3 py-1 bg-bg-tertiary border border-border-color text-text-secondary ${
                      isPixel ? 'shadow-[2px_2px_0_#000]' : 'rounded-md'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
