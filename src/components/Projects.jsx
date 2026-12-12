/* eslint-disable react/prop-types */
import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { FiGithub, FiExternalLink, FiArrowRight, FiCpu, FiLayers } from 'react-icons/fi'
import { FaJava, FaAws, FaDocker, FaBrain, FaMicrochip, FaSeedling, FaPython } from 'react-icons/fa'
import {
  SiSpringboot,
  SiPostgresql,
  SiReact,
  SiNextdotjs,
  SiFastapi,
  SiMysql,
  SiExpress,
  SiPrisma,
  SiTailwindcss,
  SiSupabase,
  SiVercel,
  SiTypescript,
  SiThreedotjs,
  SiSqlalchemy,
  SiLangchain,
} from 'react-icons/si'
import { BsCodeSlash, BsDiagram3 } from 'react-icons/bs'
import { useTheme } from '../context/ThemeContext'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
}

const iconMap = {
  Java: { icon: FaJava, color: '#f89820' },
  Python: { icon: FaPython, color: '#3776ab' },
  'Spring Boot': { icon: SiSpringboot, color: '#6db33f' },
  React: { icon: SiReact, color: '#61dafb' },
  TypeScript: { icon: SiTypescript, color: '#3178c6' },
  PostgreSQL: { icon: SiPostgresql, color: '#336791' },
  SQLAlchemy: { icon: SiSqlalchemy, color: '#d71f00' },
  FastAPI: { icon: SiFastapi, color: '#009688' },
  Docker: { icon: FaDocker, color: '#2496ed' },
  AWS: { icon: FaAws, color: '#ff9900' },
  MySQL: { icon: SiMysql, color: '#4479a1' },
  'Next.js': { icon: SiNextdotjs, color: '#e2e8f0' },
  LLaMA: { icon: FaBrain, color: '#b535f6' },
  Groq: { icon: FiCpu, color: '#f97316' },
  LangGraph: { icon: BsDiagram3, color: '#00e5ff' },
  LangChain: { icon: SiLangchain, color: '#2dba4e' },
  MCP: { icon: FiLayers, color: '#00ff88' },
  'MCP Server': { icon: FiLayers, color: '#00ff88' },
  Whisper: { icon: FaMicrochip, color: '#9b72ff' },
  Pinecone: { icon: FaSeedling, color: '#00c785' },
  'Three.js': { icon: SiThreedotjs, color: '#e2e8f0' },
  JWT: { icon: BsCodeSlash, color: '#f59e0b' },
  'Express.js': { icon: SiExpress, color: '#e2e8f0' },
  Prisma: { icon: SiPrisma, color: '#60a5fa' },
  TailwindCSS: { icon: SiTailwindcss, color: '#38bdf8' },
  Supabase: { icon: SiSupabase, color: '#3ecf8e' },
  Vercel: { icon: SiVercel, color: '#ffffff' },
}

function AnimatedArchitecture({ architectureText, techList, isPixel }) {
  const steps = architectureText.split('→').map((s) => s.trim())

  return (
    <div
      className={`mt-3 p-5 md:p-6 bg-bg-tertiary relative overflow-hidden flex flex-col md:flex-row items-center gap-6 ${
        isPixel
          ? 'border-2 border-[#262b3d] shadow-[4px_4px_0_#000]'
          : 'rounded-2xl border border-border-color/60'
      }`}
    >
      {!isPixel && (
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-purple/5 animate-pulse-glow pointer-events-none" />
      )}

      {/* Architecture Flow */}
      <div className="flex-1 flex flex-col gap-2.5 relative z-10 w-full">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col"
          >
            <div
              className={`px-3.5 py-2 bg-bg-secondary/90 border text-accent text-xs font-mono transition-colors ${
                isPixel
                  ? 'border-[#262b3d] hover:border-accent shadow-[2px_2px_0_#000]'
                  : 'border-accent/30 rounded-lg shadow-[0_0_10px_rgba(0,229,255,0.08)] glow-cyan-hover'
              }`}
            >
              <span className="text-text-dim mr-2">{String(idx + 1).padStart(2, '0')}</span>
              {step}
            </div>
            {idx < steps.length - 1 && (
              <div className="flex justify-center -my-1 opacity-55">
                <FiArrowRight className="rotate-90 text-accent text-base" />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Orbiting Orbital Tech Stack */}
      <div className="hidden md:flex relative w-[190px] h-[190px] flex-shrink-0 items-center justify-center">
        {!isPixel && (
          <div className="absolute inset-0 bg-accent-purple/10 rounded-full blur-[36px] animate-pulse-glow" />
        )}

        <div
          className={`absolute w-[172px] h-[172px] border border-border-color border-dashed opacity-40 animate-spin ${
            isPixel ? '' : 'rounded-full'
          }`}
          style={{ animationDuration: '20s' }}
        />

        <div
          className="absolute inset-0 animate-spin"
          style={{ animationDuration: '14s', animationTimingFunction: 'linear' }}
        >
          {techList.slice(0, 6).map((tech, idx) => {
            const mapped = iconMap[tech]
            if (!mapped) return null
            const Icon = mapped.icon
            const angle = (idx / Math.min(6, techList.length)) * 360
            const radius = 84
            const x = Math.cos(angle * (Math.PI / 180)) * radius
            const y = Math.sin(angle * (Math.PI / 180)) * radius

            return (
              <div
                key={tech}
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-bg-secondary border border-border-color flex items-center justify-center shadow-lg ${
                  isPixel ? 'shadow-[2px_2px_0_#000]' : 'rounded-full'
                }`}
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
              >
                <div
                  className="animate-spin"
                  style={{ animationDuration: '14s', animationDirection: 'reverse', animationTimingFunction: 'linear' }}
                >
                  <Icon className="text-lg drop-shadow-[0_0_8px_currentColor]" style={{ color: mapped.color }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index, isPixel, playSfx }) {
  const [imgError, setImgError] = useState(false)

  return (
    <motion.div
      variants={fadeUp}
      whileHover={isPixel ? { y: -4 } : { y: -6, boxShadow: '0 25px 50px -12px rgba(0,229,255,0.14)' }}
      className={`glass-card overflow-hidden flex flex-col lg:flex-row gap-8 p-6 md:p-8 transition-all duration-300 ${
        isPixel ? '' : 'rounded-[1.75rem] border border-border-color/60'
      }`}
    >
      {/* Left Column: Image, Meta & Links */}
      <div className="w-full lg:w-[36%] flex flex-col gap-5">
        <div
          className={`overflow-hidden shadow-lg bg-bg-tertiary border border-border-color relative group ${
            isPixel ? 'shadow-[4px_4px_0_#000]' : 'rounded-2xl'
          }`}
        >
          {!imgError ? (
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-52 lg:h-56 object-cover group-hover:scale-[1.03] transition-transform duration-500"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-52 flex items-center justify-center text-text-dim text-xs font-mono">
              Preview Image Missing
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span
              className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-bg-primary/90 text-accent border border-accent/40 ${
                isPixel ? 'font-pixel shadow-[2px_2px_0_#000]' : 'font-mono rounded-md backdrop-blur-md'
              }`}
            >
              {isPixel ? `QUEST_0${index + 1}` : `0${index + 1}`}
            </span>
          </div>
        </div>

        <div>
          {project.highlight && (
            <span
              className={`inline-block text-[11px] px-2.5 py-1 mb-2.5 border ${
                isPixel
                  ? 'font-pixel bg-[#040406] border-accent text-accent'
                  : 'font-mono rounded-full bg-accent/10 border-accent/30 text-accent'
              }`}
            >
              {project.highlight}
            </span>
          )}

          <h3 className={`font-bold text-2xl text-text-primary mb-1 ${isPixel ? 'font-pixel' : 'font-syne'}`}>
            {project.name}
          </h3>
          <p className="font-mono text-xs md:text-sm text-accent mb-1">{project.subtitle}</p>
          {project.period && (
            <p className="font-mono text-[11px] text-text-dim mb-5">{project.period}</p>
          )}

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => {
              const mapped = iconMap[t]
              const Icon = mapped ? mapped.icon : BsCodeSlash
              const color = mapped ? mapped.color : '#8b949e'
              return (
                <span
                  key={t}
                  title={t}
                  className={`flex items-center gap-1.5 font-mono text-xs px-2.5 py-1.5 bg-bg-tertiary border border-border-color text-text-secondary hover:border-accent/60 hover:text-accent transition-all cursor-default ${
                    isPixel ? 'shadow-[2px_2px_0_#000]' : 'rounded-lg hover:-translate-y-0.5'
                  }`}
                >
                  <Icon style={{ color }} className="text-sm flex-shrink-0" />
                  {t}
                </span>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSfx()}
                className={`flex items-center gap-2 font-mono text-xs px-4 py-2 border border-border-color bg-bg-tertiary text-text-primary hover:border-accent hover:text-accent transition-all ${
                  isPixel ? 'shadow-[3px_3px_0_#000]' : 'rounded-lg'
                }`}
              >
                <FiGithub /> Source Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSfx()}
                className={`flex items-center gap-2 text-xs px-4 py-2 font-semibold transition-all ${
                  isPixel
                    ? 'font-pixel pixel-btn bg-accent text-[#040406]'
                    : 'font-mono rounded-lg bg-accent/15 border border-accent/50 text-accent hover:bg-accent hover:text-bg-primary'
                }`}
              >
                <FiExternalLink /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Deep Engineering Case Study */}
      <div className="w-full lg:w-[64%] flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-border-color pb-2.5">
          <h4 className="font-mono text-xs text-text-dim uppercase tracking-widest">
            {isPixel ? '// SYSTEM_BLUEPRINT' : 'Engineering Case Study'}
          </h4>
        </div>

        <div>
          <strong className={`text-text-primary text-base md:text-lg ${isPixel ? 'font-pixel' : 'font-syne'}`}>
            Problem
          </strong>
          <p className="font-mono text-xs md:text-sm text-text-secondary mt-1.5 leading-relaxed">
            {project.problem}
          </p>
        </div>

        <div>
          <strong className={`text-text-primary text-base md:text-lg ${isPixel ? 'font-pixel' : 'font-syne'}`}>
            Architecture
          </strong>
          <AnimatedArchitecture
            architectureText={project.architecture}
            techList={project.tech}
            isPixel={isPixel}
          />
        </div>

        {project.decisions && project.decisions.length > 0 && (
          <div>
            <strong className={`text-text-primary text-base md:text-lg ${isPixel ? 'font-pixel' : 'font-syne'}`}>
              Key Decisions
            </strong>
            <ul className="list-disc leading-relaxed ml-5 mt-2 space-y-1.5">
              {project.decisions.map((d, i) => (
                <li key={i} className="font-mono text-xs md:text-sm text-text-secondary">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
          <div
            className={`p-4 bg-bg-secondary border border-border-color ${
              isPixel ? 'shadow-[3px_3px_0_#000]' : 'rounded-xl'
            }`}
          >
            <strong className={`text-accent-purple text-sm mb-1.5 block ${isPixel ? 'font-pixel' : 'font-syne'}`}>
              Challenges
            </strong>
            <p className="font-mono text-xs text-text-secondary leading-relaxed">{project.challenges}</p>
          </div>
          <div
            className={`p-4 bg-bg-secondary border border-border-color ${
              isPixel ? 'shadow-[3px_3px_0_#000]' : 'rounded-xl'
            }`}
          >
            <strong className={`text-accent-green text-sm mb-1.5 block ${isPixel ? 'font-pixel' : 'font-syne'}`}>
              Results
            </strong>
            <p className="font-mono text-xs text-text-secondary leading-relaxed">{project.results}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { isPixel, playSfx } = useTheme()

  return (
    <section id="projects" className="section-padding bg-bg-secondary border-t border-border-color">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <motion.p variants={fadeUp} className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
            {isPixel ? '// COMPLETED_QUESTS' : '// Selected Work'}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className={`font-bold text-3xl md:text-5xl ${
              isPixel
                ? 'font-pixel text-text-primary drop-shadow-[3px_3px_0_#00ff88]'
                : 'font-syne text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-secondary'
            }`}
          >
            Engineering Projects
          </motion.h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-10"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isPixel={isPixel}
              playSfx={playSfx}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
