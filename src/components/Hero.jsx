import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiChevronDown } from 'react-icons/fi'
import { FaJava, FaAws, FaDocker } from 'react-icons/fa'
import { SiSpringboot, SiPostgresql, SiReact, SiPython } from 'react-icons/si'
import { useTheme } from '../context/ThemeContext'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

const childVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const pixelStars = [
  { top: '14%', left: '12%', delay: '0s', size: 4 },
  { top: '26%', left: '42%', delay: '0.7s', size: 3 },
  { top: '18%', left: '78%', delay: '1.2s', size: 4 },
  { top: '65%', left: '18%', delay: '0.4s', size: 3 },
  { top: '76%', left: '54%', delay: '1.5s', size: 4 },
  { top: '48%', left: '88%', delay: '0.9s', size: 3 },
]

export default function Hero() {
  const { isPixel, playSfx } = useTheme()

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-bg-primary">
      {/* Studio Mode: Deep layered glowing background spots */}
      {!isPixel && (
        <>
          <div className="absolute top-[15%] left-[8%] w-[42rem] h-[42rem] bg-accent/10 rounded-full blur-[130px] mix-blend-screen animate-pulse-glow pointer-events-none" />
          <div
            className="absolute bottom-[8%] right-[16%] w-[36rem] h-[36rem] bg-accent-purple/10 rounded-full blur-[110px] animate-pulse-glow pointer-events-none"
            style={{ animationDelay: '2s' }}
          />
        </>
      )}

      {/* Pixel Mode: Totally Dark 8-Bit Starfield & Neon Grid */}
      {isPixel && (
        <div className="absolute inset-0 pointer-events-none">
          {pixelStars.map((star, idx) => (
            <span
              key={idx}
              className="absolute bg-accent/60 animate-pulse"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Subtle grid background */}
      <div
        className={`absolute inset-0 pointer-events-none ${isPixel ? 'opacity-[0.12]' : 'opacity-[0.06]'}`}
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: isPixel ? '32px 32px' : '60px 60px',
        }}
      />

      {/* Vertical left text */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:block">
        <span
          className="font-mono text-xs text-text-dim tracking-widest uppercase"
          style={{ writingMode: 'vertical-lr', transform: 'rotate(180deg)' }}
        >
          {isPixel ? 'PLAYER_01 // BACKEND' : 'Software Engineer'}
        </span>
      </div>

      {/* Vertical right text: year */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:block">
        <span
          className="font-mono text-xs text-text-dim tracking-widest"
          style={{ writingMode: 'vertical-lr' }}
        >
          {isPixel ? 'STAGE 2026' : '2026'}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-20 w-full pt-28 pb-16">
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          {/* Left / Main content */}
          <motion.div
            className="flex-1 z-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status / HUD Pill */}
            <motion.div variants={childVariants} className="mb-5">
              {isPixel ? (
                <div className="inline-flex items-center gap-3 px-3.5 py-1.5 bg-[#08090e] border-2 border-accent shadow-[3px_3px_0_#000] font-pixel text-[11px] text-accent">
                  <span className="w-2 h-2 bg-accent animate-ping" />
                  <span>AI ENGINEER @ FRACTAL · QUEST ACTIVE</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-bg-secondary/80 border border-border-color/80 backdrop-blur-md font-mono text-xs text-text-secondary">
                  <span className="inline-block w-2 h-2 rounded-full bg-accent-green animate-pulse shadow-[0_0_8px_#2dba4e]" />
                  <span>AI Engineer Intern @ Fractal Analytics · Open to Full-Time Roles</span>
                </div>
              )}
            </motion.div>

            {/* DIVYANSHU RAJ Text */}
            <motion.div variants={childVariants} className="mb-4">
              <h1
                className={`font-bold select-none tracking-tighter leading-none ${
                  isPixel
                    ? 'font-pixel text-text-primary drop-shadow-[4px_4px_0_#00ff88]'
                    : 'font-playfair animate-text-shimmer text-shimmer-bg bg-clip-text text-transparent bg-gradient-to-r from-accent via-white to-accent-purple'
                }`}
                style={{
                  fontSize: isPixel ? 'clamp(32px, 6vw, 72px)' : 'clamp(42px, 7.5vw, 92px)',
                  filter: isPixel ? undefined : 'drop-shadow(0 0 18px rgba(0,229,255,0.25))',
                }}
              >
                DIVYANSHU RAJ
              </h1>
            </motion.div>

            {/* Subtitle / Title */}
            <motion.h2
              variants={childVariants}
              className={`font-semibold text-lg md:text-2xl lg:text-3xl text-accent mb-4 ${
                isPixel ? 'font-pixel' : 'font-syne'
              }`}
            >
              Backend &amp; AI Systems Engineer
            </motion.h2>

            <motion.p
              variants={childVariants}
              className="font-mono text-text-secondary text-sm md:text-base mb-6 max-w-xl leading-relaxed"
            >
              Architecting scalable FastAPI &amp; Spring Boot backends, LangGraph + MCP agentic workflows, and guardrailed multimodal RAG pipelines.
            </motion.p>

            {/* Pixel Mode RPG Stats Bar OR Studio Quick Highlights */}
            <motion.div variants={childVariants} className="mb-8">
              {isPixel ? (
                <div className="max-w-md p-3.5 bg-[#08090e] border-2 border-[#262b3d] shadow-[4px_4px_0_#000] space-y-2">
                  <div className="flex items-center justify-between font-pixel text-[11px]">
                    <span className="text-accent">HP // UPTIME</span>
                    <span className="text-text-primary">100 / 100</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#040406] border border-[#262b3d] p-[1px]">
                    <div className="h-full bg-accent w-full" />
                  </div>
                  <div className="flex items-center justify-between font-pixel text-[11px] pt-1">
                    <span className="text-accent-purple">XP // CGPA</span>
                    <span className="text-text-primary">9.29 / 10.0</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#040406] border border-[#262b3d] p-[1px]">
                    <div className="h-full bg-accent-purple w-[93%]" />
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: 'Fractal Analytics', sub: 'AI Engineer Intern' },
                    { label: '9.29 CGPA', sub: 'KIIT IT · 2026' },
                    { label: 'LangGraph + MCP', sub: 'Agentic AI & Eval' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="px-3.5 py-2 rounded-xl bg-bg-secondary/70 border border-border-color/70 backdrop-blur-sm"
                    >
                      <div className="font-syne font-bold text-xs text-text-primary">{stat.label}</div>
                      <div className="font-mono text-[11px] text-accent">{stat.sub}</div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* CTAs & Socials */}
            <motion.div
              variants={childVariants}
              className="flex flex-col sm:flex-row flex-wrap gap-5 items-start sm:items-center"
            >
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => {
                    playSfx()
                    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className={`text-sm px-6 py-3 font-bold transition-all duration-200 ${
                    isPixel
                      ? 'font-pixel pixel-btn bg-accent text-[#040406]'
                      : 'font-mono rounded-xl bg-gradient-to-r from-accent to-accent-purple text-bg-primary hover:shadow-[0_0_24px_rgba(0,229,255,0.45)] hover:-translate-y-0.5'
                  }`}
                >
                  {isPixel ? '▶ VIEW_QUESTS' : 'View Projects'}
                </button>
                <a
                  href="/Divyanshu_Raj_Resume_updated.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx()}
                  className={`text-sm px-6 py-3 transition-all duration-200 ${
                    isPixel
                      ? 'font-pixel border-2 border-[#262b3d] bg-[#08090e] text-text-primary shadow-[3px_3px_0_#000] hover:border-accent hover:text-accent'
                      : 'font-mono rounded-xl border border-border-color text-text-secondary hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                  }`}
                >
                  {isPixel ? 'RESUME.PDF ↓' : 'Resume ↓'}
                </a>
              </div>

              <div className="flex gap-3 sm:ml-2 border-l-0 sm:border-l border-border-color pl-0 sm:pl-5">
                <a
                  href="https://github.com/spidyraj"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx()}
                  aria-label="GitHub"
                  className={`p-3 bg-bg-secondary border border-border-color transition-all ${
                    isPixel
                      ? 'shadow-[3px_3px_0_#000] hover:border-accent hover:text-accent'
                      : 'rounded-full hover:border-[#2dba4e] hover:text-[#2dba4e] hover:shadow-[0_0_15px_rgba(45,186,78,0.3)]'
                  }`}
                >
                  <FiGithub size={19} />
                </a>
                <a
                  href="https://linkedin.com/in/divyanshu-raj-227761278"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx()}
                  aria-label="LinkedIn"
                  className={`p-3 bg-bg-secondary border border-border-color transition-all ${
                    isPixel
                      ? 'shadow-[3px_3px_0_#000] hover:border-accent hover:text-accent'
                      : 'rounded-full hover:border-[#0a66c2] hover:text-[#0a66c2] hover:shadow-[0_0_15px_rgba(10,102,194,0.3)]'
                  }`}
                >
                  <FiLinkedin size={19} />
                </a>
                <a
                  href="mailto:divyanshu15feb.dr@gmail.com"
                  onClick={() => playSfx()}
                  aria-label="Email"
                  className={`p-3 bg-bg-secondary border border-border-color transition-all ${
                    isPixel
                      ? 'shadow-[3px_3px_0_#000] hover:border-accent hover:text-accent'
                      : 'rounded-full hover:border-[#ea4335] hover:text-[#ea4335] hover:shadow-[0_0_15px_rgba(234,67,53,0.3)]'
                  }`}
                >
                  <FiMail size={19} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Photo (Unboxed, Huge, Tech Orbits) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.35 }}
            className="flex-shrink-0 flex justify-center lg:justify-end relative w-full lg:w-auto mt-14 lg:mt-0"
          >
            <div className="relative w-[280px] h-[280px] md:w-[420px] md:h-[420px] lg:w-[480px] lg:h-[480px] flex items-center justify-center">
              {/* Vibrant Radiant Aura Core */}
              {isPixel ? (
                <div className="absolute inset-6 border-2 border-dashed border-accent/40 bg-[#08090e]/70 shadow-[8px_8px_0_#000,0_0_30px_rgba(0,255,136,0.12)]" />
              ) : (
                <div className="absolute inset-0 w-full h-full rounded-full opacity-60 mix-blend-screen animate-pulse-glow bg-[conic-gradient(from_0deg_at_50%_50%,#00e5ff_0%,#b535f6_33%,transparent_66%,#00e5ff_100%)] blur-[50px]" />
              )}

              {/* Orbiting Tech Icons */}
              <div className="absolute inset-[-10%] w-[120%] h-[120%] md:inset-[-18%] md:w-[136%] md:h-[136%] animate-spin-slower opacity-90 pointer-events-none">
                <FaJava
                  title="Java"
                  size={40}
                  className="absolute text-[#f89820] drop-shadow-[0_0_18px_#f89820]"
                  style={{ top: '50%', left: '100%', transform: 'translate(-50%, -50%)', animation: 'spin 12s linear infinite reverse' }}
                />
                <SiSpringboot
                  title="Spring Boot"
                  size={40}
                  className="absolute text-[#6db33f] drop-shadow-[0_0_15px_#6db33f]"
                  style={{ top: '89%', left: '81.1%', transform: 'translate(-50%, -50%)', animation: 'spin 12s linear infinite reverse' }}
                />
                <SiReact
                  title="React"
                  size={40}
                  className="absolute text-[#61dafb] drop-shadow-[0_0_22px_#61dafb]"
                  style={{ top: '98.8%', left: '38.8%', transform: 'translate(-50%, -50%)', animation: 'spin 12s linear infinite reverse' }}
                />
                <FaDocker
                  title="Docker"
                  size={40}
                  className="absolute text-[#2496ed] drop-shadow-[0_0_15px_#2496ed]"
                  style={{ top: '71.7%', left: '4.9%', transform: 'translate(-50%, -50%)', animation: 'spin 12s linear infinite reverse' }}
                />
                <SiPostgresql
                  title="PostgreSQL"
                  size={40}
                  className="absolute text-[#336791] drop-shadow-[0_0_18px_#336791]"
                  style={{ top: '28.3%', left: '4.9%', transform: 'translate(-50%, -50%)', animation: 'spin 12s linear infinite reverse' }}
                />
                <FaAws
                  title="AWS"
                  size={40}
                  className="absolute text-[#ff9900] drop-shadow-[0_0_15px_#ff9900]"
                  style={{ top: '1.2%', left: '38.8%', transform: 'translate(-50%, -50%)', animation: 'spin 12s linear infinite reverse' }}
                />
                <SiPython
                  title="Python"
                  size={40}
                  className="absolute text-[#3776ab] drop-shadow-[0_0_15px_#3776ab]"
                  style={{ top: '11%', left: '81.1%', transform: 'translate(-50%, -50%)', animation: 'spin 12s linear infinite reverse' }}
                />
              </div>

              {/* Foreground Image */}
              <div className="relative w-full h-[108%] z-20 flex items-end justify-center pointer-events-none">
                <img
                  src="/images/profile.png"
                  alt="Divyanshu Raj"
                  className={`w-full h-full object-contain filter brightness-110 ${
                    isPixel
                      ? 'drop-shadow-[0_0_24px_rgba(0,255,136,0.28)]'
                      : 'drop-shadow-[0_0_40px_rgba(0,229,255,0.3)]'
                  }`}
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className={`text-xs text-accent tracking-widest flex flex-col items-center gap-1 ${
            isPixel ? 'font-pixel' : 'font-mono'
          }`}
        >
          {isPixel ? '▼ PRESS DOWN ▼' : 'SCROLL DOWN'}
          <FiChevronDown className="text-lg" />
        </motion.span>
      </motion.div>
    </section>
  )
}
