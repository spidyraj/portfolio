import { motion } from 'framer-motion'
import {
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiMongodb,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiSqlalchemy,
  SiPytest,
  SiApachejmeter,
  SiGithubactions,
  SiLangchain,
} from 'react-icons/si'
import { FaBrain, FaAws, FaServer, FaDatabase, FaLock, FaNetworkWired, FaCogs } from 'react-icons/fa'
import { BsCodeSlash, BsDiagram3, BsTerminal } from 'react-icons/bs'
import { FiCpu, FiLayers, FiCheckCircle, FiShield, FiTool, FiBox, FiRepeat } from 'react-icons/fi'
import { skills } from '../data/skills'
import { useTheme } from '../context/ThemeContext'

const iconMap = {
  // Languages
  Python: { icon: SiPython, color: '#3776ab' },
  SQL: { icon: FaDatabase, color: '#38bdf8' },
  // AI / Agents
  LangGraph: { icon: BsDiagram3, color: '#00e5ff' },
  LangChain: { icon: SiLangchain, color: '#1c3c3c' },
  MCP: { icon: FiLayers, color: '#00ff88' },
  RAG: { icon: FaBrain, color: '#b535f6' },
  'Graph RAG': { icon: BsDiagram3, color: '#c084fc' },
  'Tool Calling': { icon: FiTool, color: '#f59e0b' },
  'Vector Databases': { icon: FaDatabase, color: '#00c785' },
  DeepEval: { icon: FiCheckCircle, color: '#2dba4e' },
  'Inspect AI': { icon: FiShield, color: '#f59e0b' },
  // Backend
  FastAPI: { icon: SiFastapi, color: '#009688' },
  'RESTful APIs': { icon: FaServer, color: '#00e5ff' },
  Microservices: { icon: FiLayers, color: '#a78bfa' },
  'JWT Authentication': { icon: FaLock, color: '#f59e0b' },
  SQLAlchemy: { icon: SiSqlalchemy, color: '#d71f00' },
  // Databases
  PostgreSQL: { icon: SiPostgresql, color: '#336791' },
  MySQL: { icon: SiMysql, color: '#4479a1' },
  Redis: { icon: SiRedis, color: '#dc382d' },
  MongoDB: { icon: SiMongodb, color: '#47a248' },
  // DevOps & Cloud
  Docker: { icon: SiDocker, color: '#2496ed' },
  Git: { icon: SiGit, color: '#f05032' },
  GitHub: { icon: SiGithub, color: '#e2e8f0' },
  AWS: { icon: FaAws, color: '#ff9900' },
  'CI/CD': { icon: SiGithubactions, color: '#2088ff' },
  // Tools & Testing
  Postman: { icon: SiPostman, color: '#ff6c37' },
  JMeter: { icon: SiApachejmeter, color: '#d22128' },
  'REST API Testing': { icon: FiCheckCircle, color: '#00e5ff' },
  Pytest: { icon: SiPytest, color: '#0a9edc' },
  'Claude Code': { icon: BsTerminal, color: '#d97706' },
  // Core CS
  'Data Structures & Algorithms': { icon: BsCodeSlash, color: '#00e5ff' },
  OOP: { icon: FiBox, color: '#a78bfa' },
  DBMS: { icon: FaDatabase, color: '#38bdf8' },
  'Operating Systems': { icon: FiCpu, color: '#2dba4e' },
  'Computer Networks': { icon: FaNetworkWired, color: '#f59e0b' },
  Agile: { icon: FiRepeat, color: '#00ff88' },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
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
            Technical Skills
          </motion.h2>
        </motion.div>

        <div className="space-y-10">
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
                className={`text-xs md:text-sm text-accent uppercase tracking-widest mb-4 pl-1 ${
                  isPixel ? 'font-pixel' : 'font-mono'
                }`}
              >
                {isPixel ? `[ ${group.category} ]` : group.category}
              </motion.p>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => {
                  const mapped = iconMap[skill]
                  const Icon = mapped ? mapped.icon : FaCogs
                  const color = mapped ? mapped.color : '#00e5ff'

                  return (
                    <motion.div
                      key={skill}
                      variants={fadeUp}
                      whileHover={isPixel ? { y: -2 } : { scale: 1.04, y: -2 }}
                      onClick={() => playSfx()}
                      className={`flex items-center gap-3 px-4 py-3 glass-card glow-cyan-hover font-bold text-sm md:text-base text-text-primary hover:text-accent transition-all duration-200 cursor-default group ${
                        isPixel ? 'font-pixel' : 'font-syne rounded-2xl shadow-lg'
                      }`}
                    >
                      <Icon
                        className="text-lg sm:text-xl transition-transform group-hover:scale-110 drop-shadow-md flex-shrink-0"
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
