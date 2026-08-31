import { useEffect, useState } from 'react'
import { FaArrowRight, FaCode, FaGithub, FaLinkedinIn, FaNodeJs, FaPython, FaReact, FaRegEnvelope } from 'react-icons/fa6'
import { HiOutlineSparkles } from 'react-icons/hi2'
import { LuArrowUpRight, LuDownload, LuLayers3, LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu'
import { SiExpress, SiMongodb, SiSocketdotio } from 'react-icons/si'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Qualifications from './components/Qualifications'
import WhyHireMe from './components/WhyHireMe'
import Contact from './components/Contact'

const navLinks = [
  ['Expertise', '#expertise'],
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Qualifications', '#qualifications'],
  ['Why me', '#why-hire-me'],
  ['Contact', '#contact'],
]
const skills = [
  { name: 'React.js', icon: FaReact },
  { name: 'Node.js', icon: FaNodeJs },
  { name: 'Express.js', icon: SiExpress },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'Socket.io', icon: SiSocketdotio },
  { name: 'Python', icon: FaPython },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <main className="site-shell min-h-screen overflow-hidden text-white">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="noise" />
      <nav className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
        <a href="#" className="group flex items-center gap-3" aria-label="Satyam Mishra home">
          <span className="logo-mark">SM</span>
          <span className="hidden text-sm font-semibold tracking-wide text-white/90 sm:block">Satyam Mishra</span>
        </a>
        <div className="hidden items-center gap-8 rounded-full border border-white/10 bg-white/[0.035] px-7 py-3 backdrop-blur-xl md:flex">
          {navLinks.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`${import.meta.env.BASE_URL}assets/resume/Satyam_Mishra_Resume.pdf`}
            download="Satyam_Mishra_Resume.pdf"
            className="nav-cta border-violet-500/40 bg-violet-600/20 hover:bg-violet-600/30"
            title="Download Satyam Mishra's Resume PDF"
          >
            <span>Resume</span>
            <LuDownload />
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <LuMoon /> : <LuSun />}
          </button>
          <button className="mobile-menu-button md:hidden" type="button" aria-label="Toggle navigation menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <LuX /> : <LuMenu />}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu md:hidden">
            {navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<LuArrowUpRight /></a>)}
            <a href={`${import.meta.env.BASE_URL}assets/resume/Satyam_Mishra_Resume.pdf`} download="Satyam_Mishra_Resume.pdf" className="mt-2 text-violet-400 font-semibold" onClick={() => setMenuOpen(false)}>
              Download Resume <LuDownload />
            </a>
          </div>
        )}
      </nav>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-100px)] w-full max-w-7xl items-center gap-14 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pb-20 lg:pt-8">
        <div className="animate__animated animate__fadeInLeft max-w-3xl">
          <div className="eyebrow"><span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" /></span>Available for Full-Stack & Engineering Roles</div>
          <p className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-violet-200/70"><HiOutlineSparkles className="text-base" />Entry-Level MERN Stack & AI-Assisted Developer</p>
          <h1 className="hero-title mt-5 text-[clamp(2.65rem,5.2vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.048em]">Building web apps &amp; <span className="gradient-text block pb-1">AI integrations</span> that solve real problems.</h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-7 text-slate-300/70 sm:text-base">Entry-Level MERN Stack Developer with hands-on experience building responsive full-stack web applications using React.js, Node.js, Express.js, MongoDB, REST APIs, JWT, and Socket.io. Skilled in API integration, authentication, testing, and AI-assisted development.</p>
          <div className="mt-7 flex flex-wrap gap-2.5" aria-label="Core development skills">
            {skills.map(({ name, icon: Icon }) => <span key={name} className="skill-chip"><Icon /><span>{name}</span></span>)}
          </div>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href={`${import.meta.env.BASE_URL}assets/resume/Satyam_Mishra_Resume.pdf`} download="Satyam_Mishra_Resume.pdf" className="primary-button group">Download Resume<LuDownload className="text-sm transition-transform group-hover:translate-y-0.5" /></a>
            <a href="#work" className="secondary-button group">Explore projects<FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" /></a>
          </div>
          <div className="mt-12 flex items-center gap-6 border-t border-white/10 pt-6"><p className="text-xs uppercase tracking-[0.18em] text-slate-500">Connect</p><a href="https://github.com/satyam0211/" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub"><FaGithub /></a><a href="https://www.linkedin.com/in/satyxmx/" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn"><FaLinkedinIn /></a><span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" /></div>
        </div>

        <div className="animate__animated animate__fadeInRight animate__delay-1s relative mx-auto w-full max-w-[520px] lg:ml-auto">
          <div className="orbit orbit-large" /><div className="orbit orbit-small" />
          <div className="showcase-card">
            <div className="portrait-wrap">
              <img src={`${import.meta.env.BASE_URL}assets/profile/satyam-profile.png`} alt="Satyam Mishra - MERN Stack Developer" className="portrait-image" />
              <div className="portrait-shade" />
              <div className="portrait-label"><span /> Open to collaborative dev teams</div>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-xs uppercase tracking-[0.2em] text-slate-500">MERN Stack &amp; AI-Assisted Dev</p><p className="mt-2 text-lg font-semibold text-white">Full-Stack Engineering</p></div><span className="code-icon"><FaCode /></span></div>
            <div className="metric-panel mt-5"><div className="flex items-start justify-between"><div><p className="text-xs text-slate-400">Education Score</p><p className="mt-2 text-5xl font-semibold tracking-[-0.05em]">76.8<span className="text-violet-400">%</span></p></div><div className="flex -space-x-2">{['MERN', 'API', 'AI'].map((item) => <span key={item} className="tech-dot">{item}</span>)}</div></div><div className="mt-8 grid grid-cols-8 items-end gap-2" aria-hidden="true">{[40, 55, 65, 75, 82, 90, 88, 95].map((height, index) => <span key={height} className={`chart-bar ${index === 7 ? 'active' : ''}`} style={{ height }} />)}</div></div>
            <div className="mt-4 grid grid-cols-2 gap-4"><div className="mini-card"><LuLayers3 className="text-2xl text-cyan-300" /><p className="mt-5 text-2xl font-semibold">06+</p><p className="mt-1 text-xs text-slate-500">Completed Projects</p></div><div className="mini-card"><div className="flex items-center gap-2 text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" /><span className="text-xs font-medium">B.Tech CSE</span></div><p className="mt-5 text-2xl font-semibold">BBDU</p><p className="mt-1 text-xs text-slate-500">Babu Banarasi Das Univ.</p></div></div>
          </div>
          <div className="floating-pill pill-top">MERN Stack · Socket.io · REST APIs</div><div className="floating-pill pill-bottom"><span /> Lucknow, UP · English &amp; Hindi</div>
        </div>
      </section>
      <Skills />
      <Projects />
      <Experience />
      <Qualifications />
      <WhyHireMe />
      <Contact />
    </main>
  )
}

export default App


