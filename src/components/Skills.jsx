import { FaChartBar, FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJs, FaNodeJs, FaPython, FaReact } from 'react-icons/fa6'
import { SiExpress, SiMongodb, SiMysql, SiPostman } from 'react-icons/si'
import { LuBraces, LuDatabase, LuLayoutTemplate } from 'react-icons/lu'

const skillGroups = [
  {
    number: '01',
    tone: 'violet',
    title: 'Frontend Web Development',
    description: 'Building responsive, user-friendly interfaces with React.js, modern JavaScript, and semantic HTML/CSS.',
    icon: LuLayoutTemplate,
    skills: [
      ['React.js', FaReact], ['JavaScript (ES6+)', FaJs], ['HTML5', FaHtml5], ['CSS3', FaCss3Alt],
    ],
  },
  {
    number: '02',
    tone: 'teal',
    title: 'Backend & Databases',
    description: 'Developing RESTful web services, server-side APIs, and managing relational & NoSQL databases.',
    icon: LuDatabase,
    skills: [
      ['Node.js', FaNodeJs], ['Express.js', SiExpress], ['MongoDB', SiMongodb], ['MySQL', SiMysql], ['REST APIs', LuBraces],
    ],
  },
  {
    number: '03',
    tone: 'amber',
    title: 'Data Science & Analytics',
    description: 'Exploratory data analysis, statistical modeling, data visualization, and machine learning using Python.',
    icon: FaChartBar,
    skills: [
      ['Python', FaPython], ['Pandas', FaChartBar], ['NumPy', FaChartBar], ['Matplotlib & Seaborn', FaChartBar], ['Power BI', FaChartBar], ['Tableau', FaChartBar],
    ],
  },
  {
    number: '04',
    tone: 'violet',
    title: 'Developer Tools & Workflow',
    description: 'Version control, API testing, debugging, and deployment workflows for reliable team collaboration.',
    icon: LuBraces,
    skills: [
      ['Git', FaGitAlt], ['GitHub', FaGithub], ['Postman', SiPostman], ['VS Code', LuBraces],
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
            A balanced full-stack toolkit for turning complex ideas into fast, elegant, and maintainable digital products.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {skillGroups.map(({ number, tone, title, description, icon: GroupIcon, skills }) => (
            <article key={title} className={`skill-card skill-card-${tone} group`}>
              <div className="flex items-start justify-between">
                <span className="skill-number">{number}</span>
                <span className="skill-group-icon"><GroupIcon /></span>
              </div>
              <h3 className="mt-10 text-xl font-semibold tracking-[-0.025em] text-white">{title}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-slate-400">{description}</p>
              <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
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
