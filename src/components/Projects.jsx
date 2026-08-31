import { FaArrowRight, FaChartBar, FaGithub } from 'react-icons/fa6'
import { LuArrowUpRight, LuAudioLines, LuCheck, LuCoins, LuGamepad2, LuInstagram, LuPizza } from 'react-icons/lu'

const projects = [
  {
    number: '01',
    title: 'PizzaFlow — Real-Time Pizza Ordering & Inventory Platform',
    category: 'Full-Stack MERN Application',
    description: 'A full-stack pizza ordering platform with real-time order tracking using Socket.io, Razorpay payments, JWT authentication, RBAC, and automated inventory management.',
    icon: LuPizza,
    tone: 'violet',
    image: '/assets/projects/pizzaflow-preview.jpg',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Razorpay API', 'JWT', 'Jest', 'Node-Cron'],
    work: [
      'Built a full-stack pizza ordering platform with real-time order tracking using Socket.io',
      'Integrated Razorpay payments, JWT authentication, RBAC, and automated inventory management',
      'Added Node-Cron email alerts and Jest integration testing for payments, orders, and inventory',
    ],
    result: 'Real-time Socket.io tracking & automated inventory system',
    sourceUrl: 'https://github.com/satyam0211/',
  },
  {
    number: '02',
    title: 'AI-Powered Meeting Audio & Video Transcription System',
    category: 'AI & Speech Processing',
    description: 'A speech-to-text application supporting MP3, WAV, and MP4 meeting recordings with transcript generation and Word Error Rate (WER) evaluation.',
    icon: LuAudioLines,
    tone: 'teal',
    image: '/assets/projects/ai-transcription-preview.jpg',
    stack: ['Python', 'OpenAI Whisper', 'Streamlit', 'Speech Recognition'],
    work: [
      'Built a speech-to-text application supporting MP3, WAV, and MP4 meeting recordings',
      'Implemented file validation, safe storage, transcript generation, and Word Error Rate (WER) evaluation',
      'Developed an interactive Streamlit interface for uploading media and viewing transcripts',
    ],
    result: 'High-accuracy automated transcription & WER analytics',
    sourceUrl: 'https://github.com/satyam0211/',
  },
  {
    number: '03',
    title: 'FXConvert — Real-Time Currency Converter',
    category: 'Front-End Web Application',
    description: 'A responsive web application that converts global currencies in real-time using live REST API exchange rates.',
    icon: LuCoins,
    tone: 'plum',
    image: '/assets/projects/fxconvert-preview.png',
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'REST APIs'],
    work: [
      'Built a responsive currency converter using live REST API exchange rates',
      'Added currency swapping, validation, error handling, and responsive UI',
    ],
    result: 'Real-time API integration & instant conversion',
    liveUrl: 'https://satyam0211.github.io/Fx-Currency-Convertor/',
    sourceUrl: 'https://github.com/satyam0211/Fx-Currency-Convertor',
  },
  {
    number: '04',
    title: 'Interactive Snake Game',
    category: 'Vanilla JS Arcade Game',
    description: 'Classic arcade Snake game built with pure Vanilla JavaScript, featuring score tracking and persistent local storage high scores.',
    icon: LuGamepad2,
    tone: 'amber',
    image: '/assets/projects/snake-game-preview.png',
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6)', 'Local Storage'],
    work: [
      'Developed a browser-based Snake game with keyboard controls and collision detection',
      'Added dynamic speed scaling and persistent high scores using LocalStorage',
    ],
    result: 'Smooth 60fps game loop & persistent high score',
    liveUrl: 'https://satyam0211.github.io/snake-game/',
    sourceUrl: 'https://github.com/satyam0211/snake-game',
  },
  {
    number: '05',
    title: 'Zomato Data Analysis & Visualization',
    category: 'Data Science & Sentiment Analysis',
    description: 'Exploratory data analysis and review sentiment modeling on Zomato restaurant datasets to derive key business insights.',
    icon: FaChartBar,
    tone: 'plum',
    image: '/assets/projects/zomato-analysis-preview.png',
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    work: [
      'Cleaned & preprocessed raw restaurant dataset to handle missing and noisy records',
      'Created intuitive analytical visualizations for pricing, ratings, and cuisines',
      'Executed sentiment analysis on customer reviews to highlight key satisfaction drivers',
    ],
    result: 'Actionable business & sentiment insights',
    sourceUrl: 'https://github.com/satyam0211/Zomato-Data-Analysis',
  },
  {
    number: '06',
    title: 'Insta-Clone UI',
    category: 'Responsive Interface Clone',
    description: 'A pixel-perfect, responsive frontend recreation of Instagram featuring key social media interface components.',
    icon: LuInstagram,
    tone: 'lavender',
    image: '/assets/projects/instaclone-preview.png',
    stack: ['HTML5', 'CSS3', 'Git', 'GitHub'],
    work: [
      'Recreated Instagram Stories bar, Feed posts, Direct Chat, and Profile grid layouts',
      'Enforced responsive breakpoints for smartphone and desktop viewports',
      'Structured clean semantic HTML5 markup and modern CSS flexbox/grid styling',
    ],
    result: '100% responsive social UI component system',
    sourceUrl: 'https://github.com/satyam0211/insta-clone',
  },
]

function Projects() {
  return (
    <section id="work" className="projects-section relative z-10 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker"><span /> Selected projects</p>
            <h2 className="mt-5 text-[clamp(2.25rem,4vw,4rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
              Ideas transformed into<br /><span className="gradient-text">digital outcomes.</span>
            </h2>
          </div>
          <a href="https://github.com/satyam0211/" target="_blank" rel="noreferrer" className="view-all-link group">
            View GitHub profile <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-10 space-y-5">
          {projects.map(({ number, title, category, description, icon: Icon, tone, image, stack, work, result, liveUrl, sourceUrl }) => (
            <article key={title} className={`project-card project-${tone}`}>
              <div className="project-visual">
                <span className="project-index">{number}</span>
                <img src={image.startsWith('/') ? `${import.meta.env.BASE_URL}${image.slice(1)}` : image} alt={`${title} website interface preview`} className="project-photo" loading="lazy" />
                <span className="project-type-icon"><Icon /></span>
                <p className="project-result"><span /> {result}</p>
              </div>

              <div className="project-content">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500">{category}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">{title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">{description}</p>
                <div className="mt-5 flex flex-wrap gap-2">{stack.map((item) => <span key={item} className="project-stack">{item}</span>)}</div>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500">What I delivered</p>
                  <ul className="space-y-2.5">
                    {work.map((item) => <li key={item} className="flex items-start gap-3 text-xs leading-5 text-slate-300/75"><LuCheck className="mt-1 shrink-0 text-emerald-400" />{item}</li>)}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  {liveUrl && (
                    <a href={liveUrl} target="_blank" rel="noreferrer" className="project-link primary">Live preview <LuArrowUpRight /></a>
                  )}
                  {sourceUrl && (
                    <a href={sourceUrl} target="_blank" rel="noreferrer" className="project-link"><FaGithub />Source code</a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

