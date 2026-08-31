import { LuArrowUpRight, LuBriefcaseBusiness, LuBuilding2, LuCalendarDays, LuCheck, LuMapPin } from 'react-icons/lu'

const experiences = [
  {
    period: '2025 — Present',
    role: 'Full Stack MERN & AI-Assisted Developer',
    company: 'Independent / Academic Projects',
    location: 'Lucknow, UP · Remote / Open to Relocate',
    type: 'Project Engineering',
    website: 'https://github.com/satyam0211/',
    summary: 'Designing, building, and deploying responsive full-stack web applications using React.js, Node.js, Express.js, MongoDB, REST APIs, JWT, and Socket.io.',
    achievements: [
      'Engineered PizzaFlow, a full-stack real-time ordering & inventory system with Socket.io, Razorpay payments, JWT & RBAC.',
      'Built an AI-Powered Meeting Audio & Video Transcription System with Python, OpenAI Whisper, and Streamlit.',
      'Developed FXConvert currency converter with live REST API exchange rates and country flag mapping.',
      'Created an interactive browser Snake Game with dynamic speed scaling and LocalStorage high scores.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Razorpay API', 'JWT', 'Jest', 'Python', 'Streamlit'],
    current: true,
  },
  {
    period: 'June 2025 — June 2025',
    role: 'Data Science & Machine Learning Intern',
    company: 'GrasTech',
    location: 'India · Practical Training',
    type: 'Practical Training',
    website: 'https://github.com/satyam0211/',
    summary: 'Completed 1-month practical training program covering Python fundamentals, data processing, EDA, and Machine Learning concepts.',
    achievements: [
      'Performed data cleaning, preprocessing, and EDA on real-world datasets using Python, Pandas, and NumPy.',
      'Created data visualizations and statistical plots using Matplotlib and Seaborn.',
      'Implemented fundamentals of Linear & Logistic Regression, Classification, and Sentiment Analysis.',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Machine Learning', 'EDA'],
  },
]

function Experience() {
  return (
    <section id="experience" className="experience-section relative z-10 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <div>
            <p className="section-kicker"><span /> Professional journey</p>
            <h2 className="mt-5 text-[clamp(2.25rem,4vw,4rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
              Experience built through<br /><span className="gradient-text">real-world impact.</span>
            </h2>
          </div>
          <div className="experience-intro lg:ml-auto">
            <LuBriefcaseBusiness />
            <div><strong>Practical &amp; Academic</strong><span>Building full-stack MERN &amp; AI web apps</span></div>
          </div>
        </div>

        <div className="experience-list mt-10">
          {experiences.map((item, index) => (
            <article className="experience-card" key={`${item.company}-${item.role}`}>
              <div className="experience-rail"><span className={item.current ? 'current' : ''}>{String(index + 1).padStart(2, '0')}</span></div>

              <div className="experience-company">
                <div className="company-mark"><LuBuilding2 /></div>
                <p className="mt-5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500">Company</p>
                <a href={item.website} target="_blank" rel="noreferrer" className="company-link">{item.company}<LuArrowUpRight /></a>
                <div className="mt-5 space-y-2.5 text-xs text-slate-500">
                  <p className="flex items-center gap-2"><LuCalendarDays />{item.period}</p>
                  <p className="flex items-center gap-2"><LuMapPin />{item.location}</p>
                </div>
                <span className="employment-type">{item.current && <i />} {item.type}</span>
              </div>

              <div className="experience-details">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500">Role & contribution</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white">{item.role}</h3>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400">{item.summary}</p>
                <ul className="mt-6 space-y-3">
                  {item.achievements.map((achievement) => (
                    <li key={achievement} className="flex items-start gap-3 text-xs leading-5 text-slate-300/75"><span className="achievement-check"><LuCheck /></span>{achievement}</li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2">{item.stack.map((skill) => <span className="experience-skill" key={skill}>{skill}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

