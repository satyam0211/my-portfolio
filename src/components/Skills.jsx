import { FaChartBar, FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJs, FaNodeJs, FaPython, FaReact } from 'react-icons/fa6'
import { SiExpress, SiJest, SiMongodb, SiMysql, SiPostman, SiSocketdotio } from 'react-icons/si'
import { LuBrainCircuit, LuBraces, LuDatabase, LuGlobe, LuLayoutTemplate, LuRadio } from 'react-icons/lu'

const skillGroups = [
  {
    number: '01',
    tone: 'violet',
    title: 'Frontend Web Development',
    description: 'Building responsive, user-friendly interfaces with React.js, modern JavaScript (ES6+), and semantic HTML5/CSS3.',
    icon: LuLayoutTemplate,
    skills: [
      ['React.js', FaReact], ['JavaScript (ES6+)', FaJs], ['HTML5', FaHtml5], ['CSS3', FaCss3Alt], ['Responsive Design', LuLayoutTemplate],
    ],
  },
  {
    number: '02',
    tone: 'teal',
    title: 'Backend & Databases',
    description: 'Developing RESTful web services, server-side APIs with Node.js & Express, JWT Authentication, RBAC, MongoDB & MySQL.',
    icon: LuDatabase,
    skills: [
      ['Node.js', FaNodeJs], ['Express.js', SiExpress], ['REST APIs', LuBraces], ['JWT Auth & RBAC', LuBraces], ['MongoDB', SiMongodb], ['MySQL', SiMysql],
    ],
  },
  {
    number: '03',
    tone: 'amber',
    title: 'Real-Time & Integrations',
    description: 'Real-time bidirectional communication with Socket.io, payment gateway integration via Razorpay, and Nodemailer.',
    icon: LuRadio,
    skills: [
      ['Socket.io', SiSocketdotio], ['Razorpay API', LuBraces], ['Nodemailer', LuBraces],
    ],
  },
  {
    number: '04',
    tone: 'violet',
    title: 'Testing, Tools & AI-Assisted Dev',
    description: 'Automated testing with Jest, version control with Git/GitHub, Postman, Vite, Node-Cron, and AI Vibe Coding & Prompt Engineering.',
    icon: LuBrainCircuit,
    skills: [
      ['Jest', SiJest], ['Git', FaGitAlt], ['GitHub', FaGithub], ['Postman', SiPostman], ['VS Code & Vite', LuBraces], ['AI Vibe Coding', LuBrainCircuit], ['Prompt Engineering', LuBrainCircuit],
    ],
  },
  {
    number: '05',
    tone: 'teal',
    title: 'Languages',
    description: 'Fluent in spoken and written professional communication.',
    icon: LuGlobe,
    skills: [
      ['English', LuGlobe], ['Hindi', LuGlobe],
    ],
  },
]

function Skills() {
  return (
    <section id="expertise" className="skills-section relative z-10 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-8 border-b border-white/10 pb-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="section-kicker"><span /> Technical expertise</p>
            <h2 className="mt-5 max-w-xl text-[clamp(2.25rem,4vw,4rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
              The tools behind<br /><span className="gradient-text">exceptional work.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-400 lg:ml-auto lg:text-base">
            A balanced full-stack &amp; AI-assisted toolkit for turning complex ideas into fast, elegant, and maintainable digital products.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ number, tone, title, description, icon: GroupIcon, skills }) => (
            <article key={title} className={`skill-card skill-card-${tone} group`}>
              <div className="flex items-start justify-between">
                <span className="skill-number">{number}</span>
                <span className="skill-group-icon"><GroupIcon /></span>
              </div>
              <h3 className="mt-10 text-xl font-semibold tracking-[-0.025em] text-white">{title}</h3>
              <p className="mt-3 min-h-16 text-sm leading-6 text-slate-400">{description}</p>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {skills.map(([name, Icon]) => (
                  <span className="technology-pill" data-skill={name.toLowerCase().replaceAll(/[^a-z]/g, '')} key={name}>
                    <span className="technology-icon"><Icon /></span>{name}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="skills-footer mt-5">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          <p>Always learning, refining, and expanding the stack.</p>
          <span className="ml-auto hidden text-xs uppercase tracking-[0.18em] text-slate-600 sm:block">Built for the modern web</span>
        </div>
      </div>
    </section>
  )
}

export default Skills

