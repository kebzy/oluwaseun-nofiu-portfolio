import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { projects, skills } from './data'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [light, setLight] = useState(false)
  const nav = [['About', '#about'], ['Experience', '#experience'], ['Projects', '#work'], ['Skills', '#skills'], ['Contact', '#contact']]
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const targets = document.querySelectorAll('.hero-portrait, .hero-copy > *, .section-heading, .about-copy > *, .about-note, .experience-item, .project-card, .skill-group, .contact-section > *')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    targets.forEach((target) => {
      target.classList.add('reveal')
      observer.observe(target)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className={light ? 'site-shell light-theme' : 'site-shell'}>
      <header className="header">
        <a className="brand" href="#home" aria-label="Oluwaseun Nofiu home">&lt;<span>ON</span> /&gt;</a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setLight(!light)} aria-label="Toggle color theme">{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-portrait">
            <div className="portrait-ring"><img className="portrait-photo" src="/images/oluwaseun-profile.jpg" alt="Oluwaseun Nofiu" /></div>
            <span className="tech-tag tag-react">React</span><span className="tech-tag tag-ts">TypeScript</span><span className="tech-tag tag-node">Node.js</span><span className="tech-tag tag-mongo">MongoDB</span>
          </div>
          <div className="hero-copy">
            <p className="hello">Hello, I'm</p>
            <h1>Oluwaseun <span>Nofiu</span></h1>
            <p className="role-line">I'm a <strong>Full-Stack Software Engineer</strong></p>
            <p className="hero-description">I build useful digital products and business platforms — combining thoughtful engineering, product thinking and digital strategy to turn ideas into working experiences.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">View My Work <ArrowUpRight size={16}/></a><a className="button button-outline" href="#contact">Contact Me</a></div>
            <div className="socials"><a href="https://www.linkedin.com/in/oluwaseun-nofiu/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="https://github.com/kebzy" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://dasthub.com" target="_blank" rel="noreferrer" aria-label="Dast Hub"><Code2/></a><a href="mailto:hello@dasthub.com" aria-label="Email"><Mail/></a></div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About"><ArrowDown size={18}/></a>
        </section>

        <section className="section section-wrap about-section" id="about">
          <div className="section-heading"><span>01 / ABOUT ME</span><h2>About <em>Me</em></h2><p>Engineer. Entrepreneur. Lifelong learner.</p></div>
          <div className="about-grid"><div className="about-copy"><p>I'm a software engineer and technology entrepreneur with a passion for creating useful, dependable digital experiences. I work across frontend and backend development, bringing product ideas to life with clean, maintainable code.</p><p>As Co-founder of <strong>Dast Hub</strong>, I work at the intersection of technology, business and digital growth — helping turn real challenges into practical solutions.</p><p>My approach is grounded in curiosity, continuous learning and the belief that good technology should make something better for the people who use it.</p></div><div className="about-note"><span>MY WORKING PRINCIPLE</span><strong>Build with purpose.<br/>Keep learning.<br/><em>Make it useful.</em></strong></div></div>
        </section>

        <section className="section experience-section" id="experience"><div className="section-wrap"><div className="section-heading"><span>02 / EXPERIENCE</span><h2>What I <em>do</em></h2><p>Building across technology and digital business.</p></div><div className="experience-item"><span className="experience-date">2018 — PRESENT</span><div><h3>Co-founder · Dast Hub</h3><p>Technology and digital initiatives at a digital agency, spanning web development, product thinking, digital strategy and creative problem-solving.</p></div><span className="experience-kind">LEADERSHIP</span></div><div className="experience-item"><span className="experience-date">PROJECT-BASED</span><div><h3>Full-Stack Developer · Client & Independent Work</h3><p>Designing and developing web applications, commerce experiences and business workflows with a focus on usability and maintainability.</p></div><span className="experience-kind">ENGINEERING</span></div></div></section>

        <section className="section section-wrap work-section" id="work"><div className="section-heading"><span>03 / SELECTED WORK</span><h2>Things I've <em>built</em></h2><p>A selection of products and platforms I've contributed to.</p></div><div className="project-list">{projects.map(project => <article className="project-card" key={project.number}><div className={'project-visual '+project.accent}><span>{project.number}</span><strong>{project.name}</strong><small>{project.type}</small></div><div className="project-detail"><div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>{project.url ? <a href={project.url} target="_blank" rel="noreferrer" aria-label={'Visit '+project.name}><ArrowUpRight/></a> : <span className="project-status">IN DEVELOPMENT</span>}</div></article>)}</div></section>

        <section className="section skills-section" id="skills"><div className="section-wrap"><div className="section-heading"><span>04 / TOOLKIT</span><h2>My <em>toolkit</em></h2><p>Technologies and disciplines I use to solve problems.</p></div><div className="skills-grid">{skills.map(group=><div className="skill-group" key={group.category}><h3>{group.category}</h3><div>{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></div></section>

        <section className="section section-wrap contact-section" id="contact"><div className="section-heading"><span>05 / CONTACT</span><h2>Let's build something <em>useful.</em></h2><p>Have a project, opportunity or idea worth exploring? I'd be glad to hear from you.</p></div><a className="button button-primary" href="mailto:hello@dasthub.com?subject=Let's%20connect">Start a Conversation <ArrowUpRight size={17}/></a><div className="contact-email"><Mail size={16}/> hello@dasthub.com</div></section>
      </main>
      <footer className="footer"><div className="section-wrap"><a className="brand" href="#home">&lt;<span>ON</span> /&gt;</a><span>© {new Date().getFullYear()} Oluwaseun Nofiu. Built with purpose.</span><div><a href="https://github.com/kebzy" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/oluwaseun-nofiu/" target="_blank" rel="noreferrer">LinkedIn</a></div></div></footer>
    </div>
  )
}

export default App
