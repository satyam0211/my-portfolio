import { FaGithub, FaLinkedinIn, FaPhone, FaRegEnvelope } from 'react-icons/fa6'
import { LuArrowUpRight, LuBriefcaseBusiness, LuClock3, LuMapPin, LuSend } from 'react-icons/lu'

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Job Opportunity for Satyam Mishra from ${form.get('name')}`)
    const body = encodeURIComponent(
      `Name / Company: ${form.get('name')}\nEmail: ${form.get('email')}\nRole Offered: ${form.get('projectType')}\n\nMessage:\n${form.get('message')}`,
    )
    window.location.href = `mailto:smsatyam3004@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="contact-section relative z-10 px-5 pb-8 pt-24 sm:px-8 lg:px-10 lg:pt-32">
      <div className="mx-auto max-w-7xl">
        <div className="contact-shell">
          <div className="contact-copy">
            <p className="section-kicker"><span /> Get in touch</p>
            <h2 className="mt-5 text-[clamp(2.35rem,4.5vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.05em]">
              Looking to hire a<br /><span className="gradient-text">dedicated developer?</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
              I am actively seeking Full-Time Software Engineering roles, MERN Stack Developer positions, and Data Analytics opportunities. Let&apos;s discuss how I can add value to your engineering team!
            </p>

            <div className="mt-10 space-y-3">
              <a className="contact-detail" href="mailto:smsatyam3004@gmail.com"><span><FaRegEnvelope /></span><div><small>Email</small><strong>smsatyam3004@gmail.com</strong></div><LuArrowUpRight /></a>
              <a className="contact-detail" href="tel:+917526027700"><span><FaPhone /></span><div><small>Phone / WhatsApp</small><strong>+91-7526027700</strong></div><LuArrowUpRight /></a>
              <div className="contact-detail"><span><LuMapPin /></span><div><small>Location</small><strong>Lucknow, Uttar Pradesh · Open to Relocate / Remote</strong></div></div>
              <div className="contact-detail"><span><LuBriefcaseBusiness /></span><div><small>Availability</small><strong>Ready to Join Immediately (Full-Time / Intern)</strong></div></div>
            </div>

            <div className="mt-9 flex items-center gap-4 border-t border-white/10 pt-6">
              <p className="text-[0.62rem] uppercase tracking-[0.18em] text-slate-600">Connect Online</p>
              <a className="contact-social" href="https://github.com/satyam0211/" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a className="contact-social" href="https://www.linkedin.com/in/satyxmx/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="form-field"><span>Your Name / Company</span><input name="name" type="text" placeholder="Recruiter or Hiring Manager" autoComplete="name" required /></label>
              <label className="form-field"><span>Email Address</span><input name="email" type="email" placeholder="recruiter@company.com" autoComplete="email" required /></label>
              <label className="form-field sm:col-span-2"><span>Job Opportunity / Role</span><select name="projectType" defaultValue=""><option value="" disabled>Select Job Role / Opportunity</option><option>Full-Time MERN Stack Developer</option><option>Software Development Engineer (SDE)</option><option>Junior Frontend Developer (React.js)</option><option>Data Science &amp; Analytics Role / Internship</option><option>Interview Inquiry / Campus Hiring</option><option>Other Career Opportunities</option></select></label>
            </div>
            <label className="form-field mt-5"><span>Job Details / Message</span><textarea name="message" rows="6" placeholder="Share job details, company tech stack, or interview invitation..." required /></label>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-[0.62rem] leading-5 text-slate-600">Submitting opens your email app pre-filled with job details for Satyam Mishra.</p>
              <button className="contact-submit group" type="submit">Send Message<LuSend className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></button>
            </div>
          </form>
        </div>

        <footer className="site-footer">
          <a href="#" className="flex items-center gap-3"><span className="logo-mark">SM</span><span><strong>Satyam Mishra</strong><small>Aspiring Full Stack MERN Developer</small></span></a>
          <p>© 2026 Satyam Mishra. Open for Full-Time Engineering Roles.</p>
          <a href="#" className="back-to-top">Back to top <LuArrowUpRight /></a>
        </footer>
      </div>
    </section>
  )
}

export default Contact
