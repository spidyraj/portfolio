import { motion } from 'framer-motion'
import { skills } from '../data/skills'
import {
  SiPython,
  SiSpringboot,
  SiFastapi,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiPostgresql,
  SiMysql,
  SiDocker,
  SiGit,
  SiPostman,
  SiPrisma,
  SiRailway,
  SiExpress,
  SiVercel,
  SiSupabase,
  SiSqlalchemy,
} from 'react-icons/si'
import { FaBrain, FaMicrochip, FaJava, FaAws, FaSeedling, FaServer, FaDatabase } from 'react-icons/fa'
import { BsCodeSlash, BsDiagram3 } from 'react-icons/bs'
import { FiCpu, FiLayers, FiCheckCircle, FiShield } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const iconMap = {
  Java: { icon: FaJava, color: '#f89820' },
  Python: { icon: SiPython, color: '#3776ab' },
  'Spring Boot': { icon: SiSpringboot, color: '#6db33f' },
  FastAPI: { icon: SiFastapi, color: '#009688' },
  React: { icon: SiReact, color: '#61dafb' },
  'Next.js': { icon: SiNextdotjs, color: '#e2e8f0' },
  TypeScript: { icon: SiTypescript, color: '#3178c6' },
  'REST APIs': { icon: FaServer, color: '#00e5ff' },
  Microservices: { icon: FiLayers, color: '#a78bfa' },
  SQL: { icon: FaDatabase, color: '#38bdf8' },
  PostgreSQL: { icon: SiPostgresql, color: '#336791' },
  SQLAlchemy: { icon: SiSqlalchemy, color: '#d71f00' },
  MySQL: { icon: SiMysql, color: '#4479a1' },
  Pinecone: { icon: FaSeedling, color: '#00c785' },
  Supabase: { icon: SiSupabase, color: '#3ecf8e' },
  Docker: { icon: SiDocker, color: '#2496ed' },
  Git: { icon: SiGit, color: '#f05032' },
  AWS: { icon: FaAws, color: '#ff9900' },
  Postman: { icon: SiPostman, color: '#ff6c37' },
  'Prisma ORM': { icon: SiPrisma, color: '#60a5fa' },
  Railway: { icon: SiRailway, color: '#e2e8f0' },
  LangGraph: { icon: BsDiagram3, color: '#00e5ff' },
  'MCP Server': { icon: FiLayers, color: '#00ff88' },
  'RAG Systems': { icon: FaBrain, color: '#b535f6' },
  DeepEval: { icon: FiCheckCircle, color: '#2dba4e' },
  'Inspect AI': { icon: FiShield, color: '#f59e0b' },
  'Groq / LLaMA': { icon: FiCpu, color: '#f97316' },
  Whisper: { icon: FaMicrochip, color: '#9b72ff' },
  'Express.js': { icon: SiExpress, color: '#e2e8f0' },
  Vercel: { icon: SiVercel, color: '#ffffff' },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

export default function Skills() {
  const { isPixel, playSfx } = useTheme()

  return (
    <section id="skills" className="section-padding bg-bg-primary border-t border-border-color">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <motion.p variants={fadeUp} className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
            {isPixel ? '// INVENTORY_SLOTS' : '// Tech Stack'}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className={`font-bold text-3xl md:text-5xl ${
              isPixel
                ? 'font-pixel text-text-primary drop-shadow-[3px_3px_0_#00ff88]'
                : 'font-syne text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-secondary'
            }`}
          >
            Skills
          </motion.h2>
        </motion.div>

        <div className="space-y-11">
          {skills.map((group) => (
            <motion.div
              key={group.category}
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              <motion.p
                variants={fadeUp}
                className={`text-xs md:text-sm text-accent uppercase tracking-widest mb-5 pl-1 ${
                  isPixel ? 'font-pixel' : 'font-mono'
                }`}
              >
                {isPixel ? `[ ${group.category} ]` : group.category}
              </motion.p>
              <div className="flex flex-wrap gap-3.5">
                {group.items.map((skill) => {
                  const mapped = iconMap[skill]
                  const Icon = mapped ? mapped.icon : BsCodeSlash
                  const color = mapped ? mapped.color : '#00e5ff'

                  return (
                    <motion.div
                      key={skill}
                      variants={fadeUp}
                      whileHover={isPixel ? { y: -2 } : { scale: 1.04, y: -2 }}
                      onClick={() => playSfx()}
                      className={`flex items-center gap-3 px-5 py-3.5 glass-card glow-cyan-hover font-bold text-sm md:text-base text-text-primary hover:text-accent transition-all duration-200 cursor-default group ${
                        isPixel ? 'font-pixel' : 'font-syne rounded-2xl shadow-lg'
                      }`}
                    >
                      <Icon
                        className="text-xl sm:text-2xl transition-transform group-hover:scale-110 drop-shadow-md flex-shrink-0"
                        style={{ color }}
                      />
                      <span>{skill}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
