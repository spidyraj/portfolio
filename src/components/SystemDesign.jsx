import { motion } from 'framer-motion'
import { FiDatabase, FiLock, FiServer, FiActivity } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const principles = [
  {
    id: 'api',
    num: '01',
    icon: FiActivity,
    title: 'API Design',
    color: '#00e5ff',
    content:
      'Strict REST compliance with predictable, well-scoped resources. I use Pydantic/Bean validation, cursor-based pagination for high-throughput endpoints, and standardized error envelopes.',
  },
  {
    id: 'db',
    num: '02',
    icon: FiDatabase,
    title: 'Database Optimization',
    color: '#2dba4e',
    content:
      'Composite indexing on high-read multi-tenant tables, query plan inspection to eliminate N+1 bottlenecks, and isolated Repository layers across SQLAlchemy 2.0, Prisma, and PostgreSQL.',
  },
  {
    id: 'auth',
    num: '03',
    icon: FiLock,
    title: 'Security & Guardrails',
    color: '#b535f6',
    content:
      'Defense-in-depth: stateless JWTs + bcrypt, OWASP headers, IDOR ownership checks, multi-tenant vector namespace isolation, PII masking, and sandboxed -I subprocess execution.',
  },
  {
    id: 'scale',
    num: '04',
    icon: FiServer,
    title: 'Scalability & Caching',
    color: '#ff9900',
    content:
      'Container-first horizontal scaling with Docker, SHA-256 prompt-keyed TTLCache for LLM inference, and decoupled MCP tool servers keeping heavy compute off the main event loop.',
  },
]

export default function SystemDesign() {
  const { isPixel } = useTheme()

  return (
    <section id="system-design" className="section-padding bg-bg-primary border-t border-border-color">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <motion.p variants={fadeUp} className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
            {isPixel ? '// PASSIVE_PERKS' : '// Engineering Philosophy'}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className={`font-bold text-3xl md:text-5xl ${
              isPixel
                ? 'font-pixel text-text-primary drop-shadow-[3px_3px_0_#00ff88]'
                : 'font-syne text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-secondary'
            }`}
          >
            How I Design Systems
          </motion.h2>
          <motion.p variants={fadeUp} className="font-mono text-sm text-text-secondary mt-4 max-w-2xl">
            Core principles defining my backend &amp; AI engineering approach—built for correctness, security, and scale.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {principles.map((p) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.id}
                variants={fadeUp}
                whileHover={isPixel ? { y: -3 } : { scale: 1.02, y: -4 }}
                className={`glass-card p-6 flex flex-col gap-4 relative overflow-hidden group cursor-default ${
                  isPixel ? '' : 'rounded-2xl border border-border-color/60'
                }`}
                style={{ transition: 'box-shadow 0.25s ease, border-color 0.25s ease' }}
                onMouseEnter={(e) => {
                  if (!isPixel) e.currentTarget.style.boxShadow = `0 0 25px ${p.color}28, 0 0 55px ${p.color}10`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = ''
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }}
                />

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 bg-bg-tertiary border border-border-color ${
                        isPixel ? 'shadow-[3px_3px_0_#000]' : 'rounded-xl'
                      }`}
                    >
                      <Icon className="text-xl drop-shadow-md" style={{ color: p.color }} />
                    </div>
                    <h3 className={`font-bold text-lg md:text-xl text-text-primary ${isPixel ? 'font-pixel' : 'font-syne'}`}>
                      {p.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-text-dim">{p.num}</span>
                </div>

                <p className="font-mono text-xs md:text-sm leading-relaxed text-text-secondary">
                  {p.content}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
