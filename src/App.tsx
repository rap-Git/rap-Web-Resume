import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, Check, Copy, Download, Menu, Moon, Sun, X } from 'lucide-react'
import { ProjectCard } from './components/ProjectCard'
import { certifications, filters, projects, skills } from './data/portfolio'
import profile from './assets/profile.jpeg'
import './App.css'

const links = [['About', 'about'], ['Experience', 'experience'], ['Projects', 'projects'], ['Skills', 'skills'], ['Contact', 'contact']]

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { return localStorage.getItem('re-portfolio-theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' }
  })
  const [filter, setFilter] = useState('all')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('re-portfolio-theme', theme) } catch { /* Storage can be unavailable in private contexts. */ }
  }, [theme])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('paeng.ebitner123@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = 'mailto:paeng.ebitner123@gmail.com'
    }
  }

  return <div className="portfolio">
    <header className="site-header">
      <div className="header-inner shell">
        <a className="brand" href="#hero" aria-label="Raphael Ebitner home">
          <span className="brand-mark">RE</span><span className="brand-caption">PORTFOLIO // 2026</span>
        </a>
        <nav className={mobileOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Primary navigation">
          {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMobileOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" type="button" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <Moon/> : <Sun/>}
          </button>
          <a className="button button-outline header-cv" href="/resume.pdf" download="Raphael Ebitner - Resume 2026.pdf"><Download/><span>Download CV</span></a>
          <button className="icon-btn menu-toggle" type="button" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>

    <main>
      <section className="hero-section" id="hero">
        <div className="shell hero-shell">
          <div className="hero-kicker"><span>MANILA, PHILIPPINES // CREATIVE DEV → AI TRANSFORMATION</span><span className="hero-plus" aria-hidden="true">+</span></div>
          <div className="hero-grid">
            <div className="portrait-column">
              <div className="portrait-frame"><img src={profile} alt="Portrait of Raphael Fernand Ebitner" fetchPriority="high" /></div>
              <div className="availability"><span>STATUS</span><span>OPEN TO ROLES</span></div>
            </div>
            <div className="hero-content">
              <div className="hero-name"><span>RAPHAEL FERNAND</span><h1>EBITNER</h1></div>
              <div className="hero-intro">
                <div className="role-line"><span className="status-dot"/><span>AI Transformation Specialist</span></div>
                <h2>Practical AI transformation for better team workflows.</h2>
                <p>I bring nearly three years of creative development experience building tools for creative QA, ad-variant tracking, and feed automation. I’m focused on applying that hands-on background to AI transformation: identifying repetitive work and finding practical ways to improve how teams operate.</p>
                <div className="hero-buttons">
                  <a className="button button-primary" href="#projects">Explore My Work <ArrowDown/></a>
                  <a className="button button-outline" href="/resume.pdf" download="Raphael Ebitner - Resume 2026.pdf"><Download/> Download CV</a>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-strip"><span>SCROLL TO EXPLORE</span><a href="#info-bar" aria-label="Scroll to professional information"><ArrowDown/></a></div>
        </div>
      </section>

      <section className="info-bar" id="info-bar" aria-label="Contact information">
        <div className="shell info-grid">
          <div className="info-item"><span className="info-symbol">✳</span><span>AI Transformation Specialist</span></div>
          <div className="info-item"><span className="info-symbol">↗</span><a href="tel:+639368535167">+63 936 853 5167</a></div>
          <div className="info-item"><span className="info-symbol">✉</span><a href="mailto:paeng.ebitner123@gmail.com">paeng.ebitner123@gmail.com</a></div>
        </div>
      </section>

      <section className="about-section section-rule" id="about">
        <div className="shell about-grid">
          <div className="about-profile">
            <div className="section-heading"><span className="eyebrow">01 // PROFILE</span><h2>BRIDGING CREATIVE CODE &amp; AI WORKFLOWS</h2><p>I’m pursuing AI Transformation Specialist roles, bringing hands-on experience in programming, creative QA tooling, and workflow automation. I’m interested in designing practical systems that reduce repetitive work, catch production errors early, and improve team throughput.</p></div>
            <div className="stats-grid"><div><strong>~3 YRS</strong><span>DEV EXPERIENCE</span></div><div><strong>4 TOOLS</strong><span>SHIPPED IN-HOUSE</span></div><div><strong>TTD / ADSP</strong><span>FEED PLATFORMS</span></div></div>
          </div>
          <aside className="education-column">
            <span className="eyebrow">02 // ACADEMIC FOUNDATION</span><h2>EDUCATION</h2>
            <div className="education-card"><h3>BS in Information Technology</h3><p>Specialization in Animation and Game Development</p><p>FEU Institute of Technology, Manila</p></div>
            <div className="focus-block"><h3>TRANSFORMATION FOCUS</h3><div className="focus-tags"><span>Workflow Automation</span><span>Creative QA</span><span>AI Integration</span></div></div>
          </aside>
        </div>
      </section>

      <section className="experience-section section-rule" id="experience">
        <div className="shell section-shell"><div className="section-heading section-heading-wide"><span className="eyebrow">03 // CAREER TIMELINE</span><h2>WORK EXPERIENCE</h2></div>
          <div className="timeline">
            <div className="timeline-date">2023 — PRESENT</div>
            <article className="timeline-entry"><span className="timeline-marker"/><h3>Creative Developer</h3><span className="timeline-subdate">February 2024 – Present</span>
              <div className="experience-detail"><h4>Amazon Automation Feed Builder</h4><p>Automated feed creation for The Trade Desk (TTD) and Amazon DSP (ADSP).</p></div>
              <div className="experience-detail"><h4>DCL Automation</h4><p>Built a tracker that monitors active and inactive ad variants and records status changes over time.</p></div>
              <div className="experience-detail"><h4>Perfect Pixel</h4><p>Developed an internal Chrome extension to compare layouts with design references after the team's existing tool moved to a subscription model.</p></div>
              <div className="experience-detail"><h4>Feed Checker</h4><p>Built a tool to check total pixel counts and image and video file sizes, and flag special characters in feeds.</p></div>
            </article>
            <div className="timeline-date">2023</div>
            <article className="timeline-entry"><span className="timeline-marker"/><h3>3D Modeler and 3D Artist Intern — NTEK System Inc.</h3><span className="timeline-subdate">2023</span><p>Created 3D models and visual assets to support the team's production projects.</p></article>
          </div>
        </div>
      </section>

      <section className="projects-section section-rule" id="projects">
        <div className="shell section-shell"><div className="section-heading section-heading-wide"><span className="eyebrow">04 // SELECTED AUTOMATION TOOLS</span><h2>FEATURED PROJECTS</h2></div>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map(item => <button key={item.id} type="button" className={filter === item.id ? 'filter-btn active' : 'filter-btn'} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}
          </div>
          <div className="project-grid">{projects.filter(project => filter === 'all' || project.category === filter).map(project => <ProjectCard key={project.number} project={project}/>)}</div>
        </div>
      </section>

      <section className="skills-section section-rule" id="skills">
        <div className="shell split-grid">
          <div className="skills-column"><div className="section-heading"><span className="eyebrow">05 // TECHNICAL STACK</span><h2>HARDWARE &amp; SOFTWARE PROFICIENCY</h2></div><ul className="skills-list">{skills.map(skill => <li key={skill}><span className="skill-plus">+</span><span>{skill}</span></li>)}</ul></div>
          <div className="certifications-column"><div className="section-heading"><span className="eyebrow">06 // CREDENTIALS</span><h2>CERTIFICATIONS</h2></div><ul className="certification-list">{certifications.map(item => <li key={item.name}><span>{item.name}</span><small>{item.date}</small></li>)}</ul></div>
        </div>
      </section>

      <section className="contact-section section-rule" id="contact">
        <div className="shell contact-grid"><div className="contact-copy"><span className="eyebrow">07 // GET IN TOUCH</span><h2>LET'S AUTOMATE WHAT SLOWS YOUR TEAM DOWN.</h2><p>Available for AI Transformation Specialist roles, workflow automation, and internal tooling projects.</p></div>
          <div className="contact-card"><div className="contact-row email-row"><div className="contact-value"><span className="eyebrow">EMAIL</span><a href="mailto:paeng.ebitner123@gmail.com">paeng.ebitner123@gmail.com</a></div><button className="copy-button" type="button" onClick={copyEmail}>{copied ? <Check/> : <Copy/>}<span>{copied ? 'Copied' : 'Copy'}</span></button></div><div className="contact-row"><div className="contact-value"><span className="eyebrow">PHONE</span><a href="tel:+639368535167">+63 936 853 5167</a></div><span className="location-label">MANILA, PH</span></div></div>
        </div>
      </section>
    </main>

    <footer className="site-footer"><div className="shell footer-inner"><span>© 2026 RAPHAEL FERNAND EBITNER</span><a href="#hero">BACK TO TOP <ArrowUp/></a></div></footer>
  </div>
}

export default App
