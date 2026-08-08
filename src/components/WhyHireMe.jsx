import { FaArrowRight, FaChartBar, FaRegEnvelope } from 'react-icons/fa6'
import { LuBadgeCheck, LuCodeXml, LuGauge, LuMessagesSquare, LuRocket, LuShieldCheck } from 'react-icons/lu'

const strengths = [
  {
    number: '01',
    title: 'Full Stack MERN Proficiency',
    description: 'Skilled in building complete end-to-end web applications with React.js frontend, Node.js & Express REST APIs, and MongoDB databases.',
    icon: LuCodeXml,
  },
  {
    number: '02',
    title: 'Data Analytics & AI Foundation',
    description: 'Equipped with Python data processing (Pandas, NumPy), visualization (Matplotlib, Seaborn), and introductory Machine Learning concepts.',
    icon: FaChartBar,
  },
  {
    number: '03',
    title: 'Clean & Scalable Code',
    description: 'I prioritize well-structured code, semantic HTML, modular CSS, and structured API endpoints for maintainability.',
    icon: LuShieldCheck,
  },
  {
    number: '04',
    title: 'Collaborative & Adaptive Mindset',
    description: 'Eager to contribute to team environments, solve real-world problems, and continuously learn emerging technologies.',
    icon: LuMessagesSquare,
  },
]

const proof = [
  { value: '76.8%', label: 'B.Tech CSE Score' },
  { value: '04+', label: 'Featured Projects' },
  { value: '100%', label: 'Growth Mindset' },
]

function WhyHireMe() {
  return (
    <section id="why-hire-me" className="why-section relative z-10 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="why-shell">
          <div className="why-glow" />
          <div className="relative z-10 grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-20">
            <div>
              <p className="section-kicker"><span /> Why hire me</p>
              <h2 className="mt-5 text-[clamp(2.35rem,4.5vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.05em]">
                Fresh perspective.<br /><span className="gradient-text">Dedicated execution.</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
                I bring a strong CS foundation, hands-on full-stack development experience, and analytical data skills to build software solutions that matter.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-2.5">
                {proof.map(({ value, label }) => (
                  <div className="proof-card" key={label}><strong>{value}</strong><span>{label}</span></div>
                ))}
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="mailto:smsatyam3004@gmail.com" className="primary-button group">Get in touch<FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" /></a>
                <a href="mailto:smsatyam3004@gmail.com" className="secondary-button"><FaRegEnvelope />Email Satyam</a>
              </div>

              <div className="availability-note"><span /><p>Available for Full-Time software engineering roles, internships, and dev contracts.</p></div>
            </div>

            <div className="why-grid">
              {strengths.map(({ number, title, description, icon: Icon }) => (
                <article className="why-card" key={title}>
                  <div className="flex items-start justify-between"><span className="why-icon"><Icon /></span><span className="why-number">{number}</span></div>
                  <h3 className="mt-7 text-lg font-semibold tracking-[-0.025em] text-white">{title}</h3>
                  <p className="mt-3 text-xs leading-6 text-slate-400">{description}</p>
                  <span className="why-check"><LuBadgeCheck /> Proven approach</span>
                </article>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-12 flex items-center gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
            <LuGauge className="text-lg text-teal-300/70" />
            <p>Focused on performance, precision, and progress you can measure.</p>
            <span className="ml-auto hidden text-[0.6rem] uppercase tracking-[0.2em] text-slate-600 sm:block">Ready to contribute</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyHireMe
