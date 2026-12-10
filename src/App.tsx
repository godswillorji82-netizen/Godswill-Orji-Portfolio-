import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, BriefcaseBusiness, Code2, Layers3, Mail, Menu, MousePointer2, Sparkles, Workflow, X, Database, Palette, Send, CircleHelp, Quote, MessageCircle, GraduationCap, MapPin, Phone } from 'lucide-react'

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
        <a href="#about" onClick={closeMenu}>About</a><a href="#skills" onClick={closeMenu}>Skills</a><a href="#work" onClick={closeMenu}>Projects</a><a href="#services" onClick={closeMenu}>Services</a><a href="#faq" onClick={closeMenu}>FAQ</a><a className="nav-contact" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
      </nav>
    </header>
    <main id="main-content">
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-pulse"/> PERSONAL PORTFOLIO <span className="eyebrow-line"/></div>
          <p className="hero-kicker">AI AUTOMATION BUILDER <span>·</span> DIGITAL ENTREPRENEUR</p>
          <h1>Ideas into <span className="gradient-text">digital</span><br/>possibilities<span className="hero-period">.</span></h1>
          <p className="hero-description">I'm <strong>Godswill Orji</strong> — entrepreneur, technology enthusiast, and AI Automation Builder. I work with tools such as <strong>n8n and Make</strong> for automation, and <strong>Bolt.new, Lovable, and GitHub</strong> for AI-assisted building and prototyping.</p>
          <div className="hero-actions"><a className="button button-primary" href="#skills">Explore what I do <ArrowUpRight size={17}/></a><a className="button button-quiet" href="#about">A little about me <ArrowDown size={16}/></a></div>
          <div className="hero-footnote"><span className="footnote-line"/> CURIOUS BY NATURE. BUILT THROUGH EXPERIMENTATION.</div>
        </div>
        <div className="hero-art hero-portrait-wrap" aria-label="Portrait of Godswill Orji">
          <div className="portrait-frame">
            <div className="portrait-frame-glow"/>
            <img className="hero-portrait" src="/gwillz-portrait.jpg" alt="Godswill Orji wearing a white shirt, photographed in a studio" />
            <div className="portrait-caption"><span className="portrait-caption-dot"/> GODSWILL ORJI <span>·</span> THE BUILDER</div>
          </div>
          <div className="portrait-orbit portrait-orbit-one"/>
          <div className="portrait-orbit portrait-orbit-two"/>
          <div className="portrait-chip portrait-chip-top"><span/> AI AUTOMATION BUILDER</div>
          <div className="portrait-chip portrait-chip-bottom">IDEAS / SYSTEMS / IMPACT</div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>
      <section className="intro-strip"><div className="section-wrap strip-inner"><span className="strip-label">CURRENT INTERESTS</span><div className="strip-items"><span><Workflow size={15}/> Intelligent workflows</span><i/><span><Sparkles size={15}/> AI-assisted building</span><i/><span><MousePointer2 size={15}/> Digital experiences</span></div></div></section>
      <section className="content-section section-wrap" id="about">
        <div className="section-heading"><div><p className="section-index">01 / ABOUT</p><h2>Curiosity is the <span className="gradient-text">starting point.</span></h2></div><p className="section-aside">A work in progress, shaped by learning, experimentation, and the drive to make useful things.</p></div>
        <div className="about-grid"><div className="about-statement"><span className="quote-mark">“</span><p>I enjoy finding solutions to problems and turning ideas into something useful.</p></div><div className="about-body"><p>I'm Godswill Orji, a tech enthusiast, entrepreneur, and AI Automation Builder who enjoys finding solutions to problems and turning ideas into something useful.</p><p>I've always been curious about technology — how things work, what makes them work, and how they can be used to make life easier. That curiosity, combined with my interest in business, has influenced my journey into AI, automation, and digital innovation.</p><p>I'm also the founder of GADGETGEEKS, a business born out of my passion for technology and entrepreneurship. I enjoy learning, experimenting with new tools, and bringing ideas to life. For me, the exciting part of technology isn't just understanding what it can do, but discovering how to use it to solve real problems and create opportunities.</p></div></div><div className="education-card"><div className="education-icon"><GraduationCap size={22}/></div><div className="education-copy"><span className="education-label">EDUCATION</span><h3>B.Sc. Political Science</h3><p>Rivers State University</p><span className="education-year">Graduated · 2024</span></div></div>
      </section>
      <section className="content-section focus-section" id="skills"><div className="section-wrap">
<div className="section-heading"><div><p className="section-index">02 / MY SKILLS</p><h2>Tools, ideas & <span className="gradient-text">capabilities.</span></h2></div><p className="section-aside">A practical snapshot of the areas I work with and continue to develop. No inflated proficiency scores.</p></div>
<div className="skills-grid">
<article className="skill-card"><div className="skill-icon"><Workflow size={20}/></div><h3>AI & Automation</h3><p>Thinking through processes and exploring ways to connect tools and reduce repetitive work.</p><div className="skill-tags"><span>Workflow design</span><span>n8n</span><span>Make</span><span>AI assistants</span></div></article>
<article className="skill-card"><div className="skill-icon"><Code2 size={20}/></div><h3>Vibe Coding</h3><p>Building and refining digital experiences with AI-assisted development and hands-on iteration.</p><div className="skill-tags"><span>AI-assisted building</span><span>Rapid prototyping</span><span>Debugging</span></div></article>
<article className="skill-card"><div className="skill-icon"><Database size={20}/></div><h3>Digital Systems</h3><p>Exploring how applications, integrations, and connected services work together.</p><div className="skill-tags"><span>Integrations</span><span>Product thinking</span><span>System workflows</span></div></article>
<article className="skill-card"><div className="skill-icon"><Palette size={20}/></div><h3>Digital Creativity</h3><p>Developing brand presentation and technology-focused digital content.</p><div className="skill-tags"><span>Brand presentation</span><span>Content ideas</span><span>Visual direction</span></div></article>
</div></div></section>
      <section className="content-section work-section" id="work"><div className="section-wrap">
        <div className="section-heading"><div><p className="section-index">03 / SELECTED PROJECTS</p><h2>Building in <span className="gradient-text">public.</span></h2></div><p className="section-aside">A space for real projects, experiments, and case studies as they become ready to share.</p></div>
        <div className="project-grid">
          <article className="project-card project-card-featured">
            <div className="project-card-top"><span className="project-type"><Workflow size={14}/> AI & AUTOMATION</span><span className="project-state"><i/> IN DEVELOPMENT</span></div>
            <div className="project-image-frame"><img className="project-image" src="https://screenshot2.lovable.dev/lovp_52kw610pty93r8y1adbsdzr4bg/228dc341ef4cf946af37052ae485e24f_1796758430870.png" alt="Screenshot of the actual AI Automation Hub project dashboard from Lovable" loading="lazy" /><span className="project-image-caption">ACTUAL PROJECT SCREENSHOT · 8 DEC 2026</span></div>
            <div className="project-symbol"><Workflow size={27}/></div>
            <h3>AI Automation Hub</h3>
            <p className="project-summary">An in-progress dashboard project exploring how automation workflows can be organised and monitored from one place. The concept brings workflow status, execution history, errors, and performance insights into a single interface.</p>
            <div className="project-details"><span>PROJECT FOCUS</span><p>Workflow organisation · Execution monitoring · Run history · Performance insights</p></div>
            <div className="project-tags"><span>n8n</span><span>Make</span><span>WhatsApp</span><span>AI-assisted workflows</span></div>
            <p className="project-footnote">Currently being developed. External integrations are not presented as active until configured and verified.</p>
            <a className="project-preview-link" href="https://id-preview--42ccdf53-28b7-4ba2-8234-864dabf9acbf.lovable.app" target="_blank" rel="noopener noreferrer">Open project preview <ArrowUpRight size={15}/></a>
          </article>
          <article className="project-card">
            <div className="project-card-top"><span className="project-type"><BriefcaseBusiness size={14}/> DIGITAL BUSINESS</span><span className="project-state project-state-brand">BRAND PROJECT</span></div>
            <img className="gadgetgeeks-project-artwork" src="/gadgetgeeks-brand.webp" alt="Original GADGETGEEKS brand artwork with the GG phone-outline logo and WHERE GADGET MEETS GENIUS tagline" loading="lazy" />
            <div className="project-symbol project-symbol-pink"><BriefcaseBusiness size={27}/></div>
            <h3>GadgetGeeks</h3>
            <p className="project-summary">A technology and gadget brand built around an established visual identity. This project highlights the brand's presentation and the role of consistent visuals and clear, technology-focused content.</p>
            <div className="project-details"><span>PROJECT FOCUS</span><p>Brand identity · Gadget-focused content · Digital brand presentation</p></div>
            <div className="project-tags"><span>Brand development</span><span>Gadgets</span><span>Digital creativity</span></div>
            <p className="project-footnote">Brand elements are treated as established assets and are not changed without approval.</p>
            <a className="project-preview-link" href="#gadgetgeeks-preview">Explore GADGETGEEKS <ArrowDown size={15}/></a>
          </article>
        </div>
        <div className="project-preview-list" aria-label="Project preview details">
          <details className="project-preview-panel" id="ai-hub-preview">
            <summary><span><Workflow size={17}/> AI Automation Hub — project overview</span><ArrowDown size={16}/></summary>
            <div className="project-preview-content">
              <p>An automation dashboard concept for organising workflows and monitoring activity, execution history, errors, and performance from one place.</p>
              <div className="project-preview-points"><span>Workflow management</span><span>Execution history</span><span>Analytics and errors</span><span>n8n / Make connectivity</span></div>
              <p className="project-preview-status">In development. Integrations and live workflow data are only represented as active once configured and verified.</p>
              <a className="project-preview-link" href="https://id-preview--42ccdf53-28b7-4ba2-8234-864dabf9acbf.lovable.app" target="_blank" rel="noopener noreferrer">Open current build preview <ArrowUpRight size={15}/></a>
            </div>
          </details>
          <details className="project-preview-panel" id="gadgetgeeks-preview">
            <summary><span><BriefcaseBusiness size={17}/> GADGETGEEKS — brand showcase</span><ArrowDown size={16}/></summary>
            <div className="project-preview-content">
              <p>GADGETGEEKS is my operating gadget and technology business. Its visual identity is built around a black base, neon-lime green and white, the GG phone-outline logo, and the tagline “WHERE GADGET MEETS GENIUS.”</p>
              <div className="gadgetgeeks-brand-preview" aria-label="GADGETGEEKS brand colours">
                <span className="gg-swatch gg-black">BLACK</span><span className="gg-swatch gg-lime">NEON LIME</span><span className="gg-swatch gg-white">WHITE</span>
              </div>
              <p className="project-preview-status">Brand showcase overview. Product imagery and public storefront links can be added when the approved assets and destination are ready.</p>
            </div>
          </details>
        </div>
      </div></section>
<section className="content-section work-section" id="services"><div className="section-wrap">
<div className="section-heading"><div><p className="section-index">04 / WHAT I CAN DO FOR YOU</p><h2>Ideas deserve <span className="gradient-text">useful execution.</span></h2></div><p className="section-aside">Ways I can explore a problem with you, based on my current focus and developing capabilities.</p></div>
<div className="services-grid">
<article className="service-card"><Workflow size={22}/><h3>Automation exploration</h3><p>Map repetitive processes and explore how tools such as n8n and Make could support a more connected workflow.</p></article>
<article className="service-card"><Bot size={22}/><h3>AI-assisted solutions</h3><p>Explore practical AI assistant and workflow concepts around a clearly defined use case.</p></article>
<article className="service-card"><Code2 size={22}/><h3>Digital prototyping</h3><p>Turn an early idea into a working prototype through vibe coding, iteration, and testing.</p></article>
<article className="service-card"><BriefcaseBusiness size={22}/><h3>Digital brand presentation</h3><p>Develop clear, consistent ways to present a technology or digital business online.</p></article>
</div></div></section>
<section className="content-section section-wrap" id="testimonials">
<div className="section-heading"><div><p className="section-index">05 / WHAT PEOPLE SAY</p><h2>Trust is built through <span className="gradient-text">experience.</span></h2></div><p className="section-aside">I want this space to reflect real experiences, not invented endorsements.</p></div>
<div className="testimonial-empty"><Quote size={26}/><h3>Honest feedback belongs here.</h3><p>There are no testimonials published yet. Once I have permission to share genuine feedback, this section will feature it with the right context.</p><a className="text-link" href="mailto:orjigodswill52@gmail.com?subject=Portfolio%20feedback">Share feedback <ArrowUpRight size={15}/></a></div>
</section>
<section className="content-section section-wrap review-section" id="review"><div className="review-panel"><div><p className="section-index">06 / LEAVE A REVIEW</p><h2>Worked with me or explored a project?</h2><p>Your honest feedback can help me improve. Reviews are currently collected by email; nothing is published automatically.</p></div><a className="button button-quiet" href="mailto:orjigodswill52@gmail.com?subject=Portfolio%20review&body=Hi%20Godswill%2C%0A%0AI%27d%20like%20to%20share%20some%20feedback%3A%0A">Leave feedback <Send size={15}/></a></div></section>
<section className="content-section section-wrap" id="faq">
<div className="section-heading"><div><p className="section-index">07 / FREQUENTLY ASKED QUESTIONS</p><h2>A few things you may <span className="gradient-text">wonder.</span></h2></div><p className="section-aside">A straightforward introduction to what I do and what is currently in progress.</p></div>
<div className="faq-list">
<details><summary>What kind of work do you focus on?<CircleHelp size={17}/></summary><p>My current focus is AI automation, vibe coding, digital business, and technology-led creative projects.</p></details>
<details><summary>Are all the projects on this portfolio complete?<CircleHelp size={17}/></summary><p>No. Each project is labelled according to its current status. For example, the AI Automation Hub is still in development.</p></details>
<details><summary>Can you help me explore an automation idea?<CircleHelp size={17}/></summary><p>Yes, we can discuss the process, the problem you want to solve, and whether an automation approach makes sense. The scope and feasibility should be agreed before work begins.</p></details>
<details><summary>How can I get in touch?<CircleHelp size={17}/></summary><p>Email me at orjigodswill52@gmail.com with a short description of your idea or enquiry.</p></details>
</div></section>
      <section className="contact-section section-wrap" id="contact"><div className="contact-panel"><div className="contact-orb"/><p className="section-index">08 / LET'S WORK TOGETHER</p><h2>Have an idea?<br/>Let's make it <span className="gradient-text">practical.</span></h2><p className="contact-copy">Have a project, a question, or an interesting problem to explore? Start a conversation.</p><div className="contact-action-group"><a className="button button-primary" href="https://wa.me/2348024336628?text=Hello%20Godswill%2C%20I%27d%20like%20to%20discuss%20a%20project%20or%20opportunity%20with%20you." target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> Hire Me <ArrowUpRight size={16}/></a><a className="button button-quiet" href="https://wa.me/2348024336628?text=Hello%20Godswill%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20request%20your%20CV" target="_blank" rel="noopener noreferrer"><Mail size={17}/> Request My CV <ArrowUpRight size={16}/></a></div><div className="contact-details" aria-label="Contact information"><span><MapPin size={15}/> Port Harcourt, Rivers State, Nigeria</span><span><Mail size={15}/> orjigodswill52@gmail.com</span><span><Phone size={15}/> +234 802 433 6628</span></div></div></section>
    </main>
    <footer className="site-footer section-wrap"><a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">GO</span><span>GODSWILL ORJI<span className="wordmark-dot">.</span></span></a><span className="footer-note">A DIGITAL WORK IN PROGRESS <span>·</span> © {new Date().getFullYear()} GODSWILL ORJI</span><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
  </div>
}