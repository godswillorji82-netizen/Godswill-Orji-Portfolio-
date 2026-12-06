import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, BriefcaseBusiness, Code2, Cpu, Layers3, Mail, Menu, MousePointer2, Sparkles, Workflow, X } from 'lucide-react'

const focusAreas = [
  { n: '01', icon: Workflow, title: 'AI & Automation', copy: 'Exploring practical ways to connect tools, reduce repetitive work, and make digital workflows more useful.', tags: ['Workflow design', 'AI assistants', 'Process thinking'] },
  { n: '02', icon: Code2, title: 'Vibe Coding', copy: 'Turning ideas into working digital experiences through AI-assisted building, iteration, and hands-on problem solving.', tags: ['AI-assisted development', 'Rapid prototyping', 'Product thinking'] },
  { n: '03', icon: BriefcaseBusiness, title: 'Digital Business', copy: 'Building and exploring business ideas shaped by technology, useful products, and customer needs.', tags: ['Entrepreneurship', 'Digital products', 'Business systems'] },
  { n: '04', icon: Cpu, title: 'Technology & Creation', copy: 'Learning, experimenting, and creating around the tools and ideas shaping the digital world.', tags: ['Technology', 'Digital creativity', 'Continuous learning'] },
]
const steps = [
  { n: '01', label: 'BUILD', title: 'Start with a useful idea', copy: 'Identify a real problem, understand who it affects, and define what a better outcome should look like.' },
  { n: '02', label: 'EXPERIMENT', title: 'Learn by making', copy: 'Use automation tools and AI-assisted development to test concepts, connect systems, and improve the result.' },
  { n: '03', label: 'REFINE', title: 'Make it practical', copy: 'Improve the experience through feedback, clearer workflows, and attention to the details that matter.' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <div className="site-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu}><span className="wordmark-mark">GO</span><span>GODSWILL ORJI<span className="wordmark-dot">.</span></span></a>
      <button className="mobile-menu-toggle" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
      <nav id="primary-navigation" className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
        <a href="#about" onClick={closeMenu}>About</a><a href="#focus" onClick={closeMenu}>What I do</a><a href="#approach" onClick={closeMenu}>Approach</a><a href="#work" onClick={closeMenu}>Selected work</a><a className="nav-contact" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
      </nav>
    </header>
    <main id="main-content">
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-pulse"/> PERSONAL PORTFOLIO <span className="eyebrow-line"/></div>
          <p className="hero-kicker">AI AUTOMATION BUILDER <span>·</span> DIGITAL ENTREPRENEUR</p>
          <h1>Ideas into <span className="gradient-text">digital</span><br/>possibilities<span className="hero-period">.</span></h1>
          <p className="hero-description">I'm <strong>Godswill Orji</strong> — exploring the intersection of AI, automation, technology, and digital business. I enjoy learning by building and turning promising ideas into practical experiences.</p>
          <div className="hero-actions"><a className="button button-primary" href="#focus">Explore what I do <ArrowUpRight size={17}/></a><a className="button button-quiet" href="#about">A little about me <ArrowDown size={16}/></a></div>
          <div className="hero-footnote"><span className="footnote-line"/> CURIOUS BY NATURE. BUILT THROUGH EXPERIMENTATION.</div>
        </div>
        <div className="hero-art" aria-label="Abstract digital network illustration">
          <div className="orbit orbit-outer"/><div className="orbit orbit-middle"/><div className="orbit orbit-inner"/>
          <div className="orbit-node node-top"/><div className="orbit-node node-right"/><div className="orbit-node node-bottom"/><div className="orbit-node node-left"/>
          <div className="hero-core"><div className="core-glow"/><span className="core-monogram">GO</span><span className="core-caption">IDEAS / SYSTEMS / IMPACT</span></div>
          <div className="floating-chip chip-ai"><Bot size={15}/> AI + AUTOMATION</div><div className="floating-chip chip-code"><Code2 size={15}/> VIBE CODING</div><div className="floating-chip chip-build"><Layers3 size={15}/> DIGITAL BUILDING</div>
          <div className="art-index">FIG. 001 <span>—</span> THE BUILDER'S MINDSET</div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>
      <section className="intro-strip"><div className="section-wrap strip-inner"><span className="strip-label">CURRENT INTERESTS</span><div className="strip-items"><span><Workflow size={15}/> Intelligent workflows</span><i/><span><Sparkles size={15}/> AI-assisted building</span><i/><span><MousePointer2 size={15}/> Digital experiences</span></div></div></section>
      <section className="content-section section-wrap" id="about">
        <div className="section-heading"><div><p className="section-index">01 / ABOUT</p><h2>Curiosity is the <span className="gradient-text">starting point.</span></h2></div><p className="section-aside">A work in progress, shaped by learning, experimentation, and the drive to make useful things.</p></div>
        <div className="about-grid"><div className="about-statement"><span className="quote-mark">“</span><p>I believe technology becomes interesting when it helps people do something better.</p></div><div className="about-body"><p>My interests sit across AI automation, vibe coding, entrepreneurship, and digital creativity. I'm developing my skills by exploring tools, building experiments, and learning how technology can solve everyday problems.</p><p>This portfolio is a living record of that journey: the ideas I'm exploring, the things I'm building, and the lessons I pick up along the way.</p><a className="text-link" href="#focus">Explore my focus areas <ArrowRight size={16}/></a></div></div>
      </section>
      <section className="content-section focus-section" id="focus"><div className="section-wrap">
        <div className="section-heading"><div><p className="section-index">02 / WHAT I DO</p><h2>Where I put my <span className="gradient-text">energy.</span></h2></div><p className="section-aside">Four connected areas of interest. The work and experience will keep evolving.</p></div>
        <div className="focus-grid">{focusAreas.map(area => { const Icon = area.icon; return <article className="focus-card" key={area.n}><div className="card-topline"><span>{area.n}</span><Icon size={21} strokeWidth={1.6}/></div><h3>{area.title}</h3><p>{area.copy}</p><div className="tag-list">{area.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article> })}</div>
      </div></section>
      <section className="content-section section-wrap" id="approach">
        <div className="section-heading"><div><p className="section-index">03 / APPROACH</p><h2>Learn it. Build it. <span className="gradient-text">Improve it.</span></h2></div><p className="section-aside">A practical approach to learning and creating in a fast-moving digital world.</p></div>
        <div className="approach-list">{steps.map(step => <article className="approach-row" key={step.n}><span className="approach-number">{step.n}</span><span className="approach-label">{step.label}</span><h3>{step.title}</h3><p>{step.copy}</p><ArrowUpRight className="approach-arrow" size={19}/></article>)}</div>
      </section>
      <section className="content-section work-section" id="work"><div className="section-wrap">
        <div className="section-heading"><div><p className="section-index">04 / SELECTED WORK</p><h2>Building in <span className="gradient-text">public.</span></h2></div><p className="section-aside">A space for real projects, experiments, and case studies as they become ready to share.</p></div>
        <div className="project-grid">
          <article className="project-card project-card-featured">
            <div className="project-card-top"><span className="project-type"><Workflow size={14}/> AI & AUTOMATION</span><span className="project-state"><i/> IN DEVELOPMENT</span></div>
            <div className="project-symbol"><Workflow size={27}/></div>
            <h3>AI Automation Hub</h3>
            <p className="project-summary">An in-progress dashboard project exploring how automation workflows can be organised and monitored from one place. The concept brings workflow status, execution history, errors, and performance insights into a single interface.</p>
            <div className="project-details"><span>PROJECT FOCUS</span><p>Workflow organisation · Execution monitoring · Run history · Performance insights</p></div>
            <div className="project-tags"><span>n8n</span><span>Make</span><span>WhatsApp</span><span>AI-assisted workflows</span></div>
            <p className="project-footnote">Currently being developed. External integrations are not presented as active until configured and verified.</p>
          </article>
          <article className="project-card">
            <div className="project-card-top"><span className="project-type"><BriefcaseBusiness size={14}/> DIGITAL BUSINESS</span><span className="project-state project-state-brand">BRAND PROJECT</span></div>
            <div className="project-symbol project-symbol-pink"><BriefcaseBusiness size={27}/></div>
            <h3>GadgetGeeks</h3>
            <p className="project-summary">A technology and gadget brand built around an established visual identity. This project highlights the brand's presentation and the role of consistent visuals and clear, technology-focused content.</p>
            <div className="project-details"><span>PROJECT FOCUS</span><p>Brand identity · Gadget-focused content · Digital brand presentation</p></div>
            <div className="project-tags"><span>Brand development</span><span>Gadgets</span><span>Digital creativity</span></div>
            <p className="project-footnote">Brand elements are treated as established assets and are not changed without approval.</p>
          </article>
        </div>
      </div></section>
      <section className="contact-section section-wrap" id="contact"><div className="contact-panel"><div className="contact-orb"/><p className="section-index">05 / CONTACT</p><h2>Good things start<br/>with a <span className="gradient-text">conversation.</span></h2><p className="contact-copy">Have an idea, a project, or an interesting problem to explore? Let's connect.</p><a className="button button-primary contact-email-button" href="mailto:orjigodswill52@gmail.com"><Mail size={17}/> Email me <ArrowUpRight size={16}/></a><p className="contact-email-address"><a href="mailto:orjigodswill52@gmail.com">orjigodswill52@gmail.com</a></p></div></section>
    </main>
    <footer className="site-footer section-wrap"><a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">GO</span><span>GODSWILL ORJI<span className="wordmark-dot">.</span></span></a><span className="footer-note">A DIGITAL WORK IN PROGRESS <span>·</span> © {new Date().getFullYear()} GODSWILL ORJI</span><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
  </div>
}