import { LuAward, LuBookOpen, LuCalendarDays, LuExternalLink, LuGraduationCap, LuMapPin, LuMedal } from 'react-icons/lu'

const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering (CSE)',
    institution: 'Babu Banarasi Das University',
    location: 'Lucknow, Uttar Pradesh',
    period: '2022 — Present',
    grade: 'Score: 76.86%',
    summary: 'Comprehensive training in core Computer Science, full-stack software development, database management systems, and algorithms.',
    subjects: ['Full Stack Development', 'Data Structures', 'Database Systems', 'Software Engineering'],
  },
  {
    degree: 'Class XII (Senior Secondary)',
    institution: 'UP Board (English Medium)',
    location: 'Uttar Pradesh, India',
    period: 'Passed 2022',
    grade: 'Score: 71.6%',
    summary: 'Higher secondary education with a focus on Mathematics, Physics, Chemistry, and English.',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English'],
  },
  {
    degree: 'Class X (Secondary)',
    institution: 'UP Board (English Medium)',
    location: 'Uttar Pradesh, India',
    period: 'Passed 2020',
    grade: 'Score: 82.5%',
    summary: 'Secondary school education establishing core scientific, analytical, and mathematical fundamentals.',
    subjects: ['Science', 'Mathematics', 'English', 'Social Science'],
  },
]

const certifications = [
  {
    title: 'Data Science & AI Program',
    provider: 'Certified Technical Training',
    year: '2025',
    icon: LuBookOpen,
    url: '/assets/certifications/data-science-cert.png',
  },
  {
    title: 'TenzorX Hackathon Certification',
    provider: 'TenzorX',
    year: '2025',
    icon: LuMedal,
    url: '/assets/certifications/tenzorx-hackathon-cert.png',
  },
  {
    title: 'Soft Skill Training Program',
    provider: 'Babu Banarasi Das University',
    year: '2025',
    icon: LuAward,
    url: '/assets/certifications/soft-skills-cert.png',
  },
]

function Qualifications() {
  return (
    <section id="qualifications" className="qualifications-section relative z-10 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <p className="section-kicker"><span /> Education & credentials</p>
            <h2 className="mt-5 text-[clamp(2.25rem,4vw,4rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
              Knowledge backed by<br /><span className="gradient-text">formal foundations.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-400 lg:ml-auto lg:text-base">
            Academic training and industry credentials that support thoughtful engineering, continuous learning, and dependable delivery.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
          <div className="space-y-5">
            {education.map((item, index) => (
              <article className="education-card" key={item.degree}>
                <div className="education-icon"><LuGraduationCap /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-500">Qualification {String(index + 1).padStart(2, '0')}</p>
                      <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em] text-white">{item.degree}</h3>
                      <p className="mt-2 text-sm font-medium text-slate-300/80">{item.institution}</p>
                    </div>
                    <span className="qualification-grade">{item.grade}</span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                    <span className="flex items-center gap-2"><LuCalendarDays />{item.period}</span>
                    <span className="flex items-center gap-2"><LuMapPin />{item.location}</span>
                  </div>
                  <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-6 text-slate-400">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{item.subjects.map((subject) => <span className="qualification-tag" key={subject}>{subject}</span>)}</div>
                </div>
              </article>
            ))}
          </div>

          <aside className="certifications-panel">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div><p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-500">Professional learning</p><h3 className="mt-2 text-lg font-semibold text-white">Certifications</h3></div>
              <span className="certificate-count">03</span>
            </div>
            <div className="mt-3">
              {certifications.map(({ title, provider, year, icon: Icon, url }) => (
                <a className="certificate-item group" href={url.startsWith('/') ? `${import.meta.env.BASE_URL}${url.slice(1)}` : url} target="_blank" rel="noreferrer" key={title} title="Click to view certificate image">
                  <span className="certificate-icon"><Icon /></span>
                  <span className="min-w-0 flex-1"><strong>{title}</strong><small>{provider} · {year} (Click to view image)</small></span>
                  <LuExternalLink className="certificate-link-icon" />
                </a>
              ))}
            </div>
            <div className="learning-note"><span /><p>Committed to continuous professional development.</p></div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Qualifications
