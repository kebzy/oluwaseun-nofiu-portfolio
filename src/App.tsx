import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Github,
  Linkedin, Mail, Menu, X, Sparkles, Terminal, Layers3, Globe2, Send,
  MapPin
} from 'lucide-react'
import { projects, skills } from './data'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const nav = [['About', '#about'], ['Experience', '#experience'], ['Work', '#work'], ['Skills', '#skills'], ['Contact', '#contact']]

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" aria-label="Oluwaseun Nofiu home"><span className="brand-mark">ON</span><span>oluwaseun<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT OPPORTUNITIES</motion.div>
            <motion.h1 initial="hidden" animate="visible" variants={{...fadeUp, visible:{...fadeUp.visible, transition:{...fadeUp.visible.transition, delay:.08}}}}>I build digital<br /><span className="gradient-text">experiences</span> that<br />move businesses forward.</motion.h1>
            <motion.p className="hero-lede" initial="hidden" animate="visible" variants={{...fadeUp, visible:{...fadeUp.visible, transition:{...fadeUp.visible.transition, delay:.16}}}}>I'm Oluwaseun Nofiu — a full-stack software engineer and technology entrepreneur turning complex ideas into useful products, thoughtful systems and meaningful digital experiences.</motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="visible" variants={{...fadeUp, visible:{...fadeUp.visible, transition:{...fadeUp.visible.transition, delay:.24}}}}>
              <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ArrowRight size={16} /></a>
            </motion.div>
            <motion.div className="hero-meta" initial="hidden" animate="visible" variants={fadeUp}>
              <span><MapPin size={14} /> Nigeria · Working globally</span>
              <span className="meta-divider" />
              <span><Code2 size={14} /> Product-minded engineering</span>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{opacity:0, scale:.96, y:20}} animate={{opacity:1, scale:1, y:0}} transition={{duration:.8, delay:.2}}>
            <div className="portrait-frame">
              <img src="/images/oluwaseun-profile.jpg" alt="Oluwaseun Nofiu in a navy suit at the Dast Hub office" />
              <div className="portrait-shade" />
              <div className="portrait-caption"><span className="caption-kicker">THE PERSON BEHIND THE BUILDS</span><strong>Oluwaseun Nofiu</strong><span>Engineer · Founder · Creator</span></div>
            </div>
            <div className="floating-card floating-code"><span className="float-icon"><Terminal size={16}/></span><span><b>Build with purpose</b><small>From idea to impact</small></span></div>
            <div className="floating-card floating-spark"><Sparkles size={17}/><span>Curiosity in motion</span></div>
            <div className="visual-orbit" />
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
        </section>

        <section className="intro-strip"><div className="section-wrap strip-inner"><span>ENGINEERING</span><i /> <span>ENTREPRENEURSHIP</span><i /> <span>DIGITAL GROWTH</span><i /> <span>PRODUCT THINKING</span></div></section>

        <section className="section section-wrap about-section" id="about">
          <div className="section-label"><span>01 / ABOUT</span><span className="label-line" /></div>
          <div className="about-grid">
            <div><p className="section-kicker">A little about what I do</p><h2>Technology is most powerful when it <span className="serif-italic">solves something real.</span></h2></div>
            <div className="about-body"><p>I work at the intersection of software engineering, business and digital strategy. My focus is building reliable web applications and digital products that make work simpler, help businesses connect with people and create room for growth.</p><p>As Co-founder of <strong>Dast Hub</strong>, I bring ideas to life through technology and creative problem-solving — from shaping product direction to engineering the systems behind the experience.</p><a className="text-link" href="#experience">More about my journey <ArrowUpRight size={16}/></a></div>
          </div>
          <div className="values-row"><div><span>01</span><b>Think in systems</b><p>Build foundations that can grow.</p></div><div><span>02</span><b>Stay curious</b><p>Keep learning, testing and improving.</p></div><div><span>03</span><b>Make it useful</b><p>Put people and outcomes first.</p></div></div>
          <div className="workspace-photo"><img src="/images/oluwaseun-workspace.jpg" alt="Oluwaseun Nofiu working at his desk in the Dast Hub office" /><div><span>IN THE WORKSPACE</span><strong>Ideas become products through focused work.</strong></div></div>
        </section>

        <section className="section experience-section" id="experience"><div className="section-wrap">
          <div className="section-label"><span>02 / EXPERIENCE</span><span className="label-line" /></div>
          <div className="experience-grid"><div><p className="section-kicker">Where ideas become action</p><h2>Building at the intersection of <span className="serif-italic">business & technology.</span></h2><p className="experience-intro">A founder's mindset with an engineer's attention to detail.</p></div>
          <div className="timeline">
            <article className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-top"><span>CO-FOUNDER · TECHNOLOGY & DIGITAL</span><span>2018 — PRESENT</span></div><h3>Dast Hub</h3><p>Leading technology and digital initiatives at a digital agency — translating business needs into web experiences, digital strategies and practical solutions for clients.</p><div className="mini-tags"><span>Leadership</span><span>Web Development</span><span>Digital Strategy</span></div></article>
            <article className="timeline-item"><div className="timeline-marker"><Layers3 size={17}/></div><div className="timeline-top"><span>FULL-STACK DEVELOPMENT</span><span>PROJECT-BASED</span></div><h3>Independent & Client Projects</h3><p>Designing and developing web platforms, commerce experiences and application workflows with a focus on usability, maintainability and real business needs.</p><div className="mini-tags"><span>React</span><span>TypeScript</span><span>Node.js</span><span>MongoDB</span></div></article>
          </div></div>
        </div></section>

        <section className="section section-wrap work-section" id="work">
          <div className="section-label"><span>03 / SELECTED WORK</span><span className="label-line" /></div>
          <div className="work-heading"><div><p className="section-kicker">A selection of things I've helped build</p><h2>Work that makes<br /><span className="serif-italic">an impact.</span></h2></div><p>From AI-powered business tools to digital commerce, each project starts with a problem worth solving.</p></div>
          <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}><div className={'project-art '+project.accent}><div className="art-grid" /><span className="project-index">{project.number}</span><div className="art-symbol">{project.number === '01' ? <Sparkles size={42}/> : project.number === '02' ? <Globe2 size={42}/> : project.number === '03' ? <Layers3 size={42}/> : <Code2 size={42}/>}</div><span className="art-caption">{project.type}</span></div><div className="project-info"><div className="project-title-row"><div><span className="project-type">{project.type}</span><h3>{project.name}</h3></div>{project.url ? <a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={'Visit '+project.name}><ArrowUpRight size={20}/></a> : <span className="project-link project-in-progress"><ArrowUpRight size={20}/></span>}</div><p>{project.description}</p><div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></article>)}</div>
        </section>

        <section className="section skills-section" id="skills"><div className="section-wrap">
          <div className="section-label"><span>04 / TOOLKIT</span><span className="label-line" /></div><div className="skills-grid"><div><p className="section-kicker">Tools of the trade</p><h2>Curious by nature.<br/><span className="serif-italic">Versatile by design.</span></h2><p className="skills-intro">The right tool depends on the problem. These are the technologies and disciplines I use to turn ideas into working products.</p></div><div className="skill-groups">{skills.map(group=><div className="skill-group" key={group.category}><h3>{group.category}</h3><div className="skill-pills">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></div>
        </div></section>

        <section className="section section-wrap approach-section"><div className="section-label"><span>05 / APPROACH</span><span className="label-line" /></div><div className="approach-grid"><div><p className="section-kicker">How I approach the work</p><h2>Good work is a balance of <span className="serif-italic">clarity, craft and care.</span></h2></div><div className="approach-cards"><div><span>01</span><h3>Understand first</h3><p>Get close to the real challenge, the people and the desired outcome.</p></div><div><span>02</span><h3>Build thoughtfully</h3><p>Choose practical technology and create a clear, dependable experience.</p></div><div><span>03</span><h3>Improve continuously</h3><p>Learn from feedback, refine the details and keep moving forward.</p></div></div></div></section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="section-label"><span>06 / CONTACT</span><span className="label-line" /></div><p className="section-kicker">Have a project or an interesting challenge?</p><h2>Let's make something<br/><span className="serif-italic">meaningful together.</span></h2><a className="button button-primary contact-button" href="mailto:hello@dasthub.com?subject=Let's%20work%20together">Start a conversation <ArrowUpRight size={17}/></a><div className="contact-bottom"><span><Mail size={15}/> hello@dasthub.com</span><span>Based in Nigeria · Open to global collaboration</span></div></div></section>
      </main>
      <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">ON</span><span>oluwaseun<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} Oluwaseun Nofiu. Built with purpose.</span><div className="socials"><a href="https://github.com/kebzy" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/oluwaseun-nofiu/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:hello@dasthub.com" aria-label="Email"><Mail size={17}/></a></div></div></footer>
    </div>
  )
}

export default App
