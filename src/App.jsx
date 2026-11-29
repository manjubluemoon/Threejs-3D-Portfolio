import { useEffect, useState } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { destinations, flagship, principles } from "./content";
import "./index.css";

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><span>MG</span><i /></span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" to="/" aria-label="Manjunatha Gowda home"><Mark /><span>MANJUNATHA GOWDA<small>ARCHITECTURE · RESEARCH</small></span></Link>
    <button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
    <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Portfolio destinations">
      <NavLink end to="/">Overview</NavLink>
      {destinations.map((item) => <NavLink key={item.slug} to={`/${item.slug}`}>{item.nav}</NavLink>)}
      <a className="nav-contact" href="mailto:manjubluemoon@gmail.com">Let’s connect <span aria-hidden="true">↗</span></a>
    </nav>
  </div></header>;
}

function OrbitalGraphic({ compact = false }) {
  return <div className={compact ? "orbital orbital-compact" : "orbital"} role="img" aria-label="Abstract diagram connecting cloud, identity, workplace and research">
    <div className="orbital-glow"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
    <div className="orbit-core"><span>MG</span><small>THOUGHTFUL<br/>SYSTEMS</small></div>
    <span className="orbit-tag tag-cloud">CLOUD</span><span className="orbit-tag tag-identity">IDENTITY</span><span className="orbit-tag tag-workplace">WORKPLACE</span><span className="orbit-tag tag-research">RESEARCH</span>
    <span className="orbit-dot dot-a"/><span className="orbit-dot dot-b"/><span className="orbit-dot dot-c"/>
  </div>;
}

function Eyebrow({ children }) { return <div className="eyebrow"><span className="eyebrow-line"/>{children}</div>; }

function Hero({ title, lead, label, number, compact = false }) {
  return <section className={compact ? "hero destination-hero" : "hero home-hero"}>
    <div className="hero-copy"><Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1><p className="hero-lead">{lead}</p>
      <div className="hero-actions"><a className="button button-dark" href="#focus">Explore the work <span aria-hidden="true">↓</span></a><a className="text-link" href="mailto:manjubluemoon@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a></div>
      <div className="hero-note">CLOUD <span className="note-separator">/</span> IDENTITY <span className="note-separator">/</span> WORKPLACE <span className="note-separator">/</span> RESEARCH</div>
    </div>
    <div className="hero-art"><span className="art-index">{number} <i/> 05</span><OrbitalGraphic compact={compact}/><span className="art-caption">Clarity across connected systems</span></div>
  </section>;
}

function DestinationGrid() {
  return <section className="section destination-section" id="focus"><div className="section-heading">
    <div><Eyebrow>One practice · five perspectives</Eyebrow><h2>Explore the<br/><em>disciplines.</em></h2></div>
    <p>Focused perspectives for the systems that shape how people work, connect and discover.</p>
  </div><div className="destination-grid">{destinations.map((item, index) => <Link to={`/${item.slug}`} className={`destination-card destination-${item.slug}`} key={item.slug}>
    <div className="card-visual" role="img" aria-label={`${item.nav} abstract portfolio illustration`}/><div className="card-top"><span>0{index + 2}</span><span className="card-arrow" aria-hidden="true">↗</span></div><div className="card-icon" aria-hidden="true">{item.symbol}</div>
    <div className="card-bottom"><h3>{item.title}</h3><p>{item.short}</p><span className="card-link">View perspective <b aria-hidden="true">→</b></span></div>
  </Link>)}</div></section>;
}

function CareerProfile() {
  const milestones = [
    { years: "2003 — 2007", role: "Infrastructure & network support", detail: "Infrastructure, network and end-user computing support; early Active Directory and messaging responsibilities." },
    { years: "2007 — 2010", role: "Messaging & collaboration specialist", detail: "Exchange, Skype for Business, high availability, disaster recovery and multi-site operations." },
    { years: "2010 — 2011", role: "Cloud / messaging consultant", detail: "Office 365 and Azure migrations, including hybrid messaging architecture." },
    { years: "2011 — present", role: "Senior Manager, Azure & Microsoft 365", detail: "Cloud architecture, collaboration platforms, identity, security, governance and technical leadership." },
  ];
  return <>
    <section className="career-section section" aria-labelledby="career-title">
      <div className="career-intro"><Eyebrow>Career snapshot</Eyebrow><h2 id="career-title">Experience built<br/>across <em>the stack.</em></h2><p>Selected career details from the resumes prepared over the past year, gathered into one place.</p>
        <div className="career-stats"><div><strong>20+</strong><span>years in enterprise IT</span></div><div><strong>15+</strong><span>years with Microsoft cloud</span></div><div><strong>~15K</strong><span>users in environment supported</span></div></div>
        <p className="career-note">Scale and tenure are drawn from your resume. The examples elsewhere on this site remain illustrative unless explicitly identified as experience.</p>
      </div>
      <div className="career-timeline">{milestones.map((m) => <article className="career-entry" key={m.years}><span className="career-years">{m.years}</span><div><h3>{m.role}</h3><p>{m.detail}</p></div></article>)}</div>
    </section>
    <section className="credentials-band section" aria-label="Education and credentials"><div><Eyebrow>Education & credentials</Eyebrow><p><strong>CCSP</strong> · ISC2 <span> / </span> <strong>MCSE</strong> · Cloud Platform & Infrastructure <span> / </span> <strong>MCSA</strong> <span> / </span> OCI Foundations Associate</p></div><p><strong>PhD, Neuromorphic Computing</strong> · in progress, Shiv Nadar University Chennai <span> / </span> M.Phil. Cloud Computing · Periyar University <span> / </span> MCA · Annamalai University</p></section>
  </>;
}

function VisualFeature({ research = false }) {
  return <section className={research ? "visual-feature visual-feature-research" : "visual-feature"}>
    <div className="visual-image"><img src="/portfolio-materials.jpg" alt="Abstract artwork connecting a cloud network with layered crystalline material structures" loading="lazy"/><span className="image-caption">CLOUD SYSTEMS <i/> MATERIALS & COMPUTATION</span></div>
    <div className="visual-copy"><Eyebrow>{research ? "Materials · computation · measurement" : "A connected point of view"}</Eyebrow><h2>{research ? <>From material<br/>to <em>intelligence.</em></> : <>Systems thinking,<br/><em>made visible.</em></>}</h2><p>{research ? "A visual expression of the topics gathered here: ferroelectric materials, neuromorphic computing, AI/ML, MXenes and OSL. Research interests are presented without implying completed results." : "A career across cloud platforms, identity and digital workplace architecture, alongside an active research interest in intelligent materials and computing."}</p>{research && <span className="art-note">Generated conceptual artwork · not an experimental image</span>}</div>
  </section>;
}

function Principles() {
  return <section className="section principles-section"><div className="principles-intro"><Eyebrow>How I think</Eyebrow><h2>Technology should<br/>make <em>complexity</em><br/>feel manageable.</h2><p>Good architecture creates room to move. It connects strategy, security and everyday experience into systems people can understand and trust.</p></div>
    <div className="principles-list">{principles.map((p, i) => <article className="principle" key={p.title}><span className="principle-num">0{i + 1}</span><div><h3>{p.title}</h3><p>{p.text}</p></div><span className="principle-mark" aria-hidden="true">↗</span></article>)}</div>
  </section>;
}

function PatternCard({ item, index }) {
  const isResearch = item.context.startsWith("Research framing");
  return <article className="pattern-card"><div className="pattern-meta"><span>{isResearch ? "RESEARCH FRAMING" : "ILLUSTRATIVE DESIGN PATTERN"}</span><span>0{index + 1}</span></div><h3>{item.title}</h3><p className="pattern-context">{item.context}</p><div className="pattern-divider"/><h4>{isResearch ? "Research considerations" : "Design considerations"}</h4><ul>{item.points.map((p) => <li key={p}>{p}</li>)}</ul><p className="pattern-disclaimer">{isResearch ? "Research framing only; not a claim of completed work or published results." : "A representative architecture pattern; not a claim of a specific client engagement or measured outcome."}</p></article>;
}

function DestinationPage({ item }) {
  useEffect(() => {
    document.title = `${item.title} — Manjunatha Gowda`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", item.lead);
  }, [item]);
  return <><Hero title={item.hero} lead={item.lead} label={item.label} number={item.number} compact/>{item.slug === "research" && <VisualFeature research/>}
    <section className="section focus-section" id="focus"><div className="section-heading"><div><Eyebrow>Perspective</Eyebrow><h2>{item.sectionTitle}</h2></div><p>{item.sectionLead}</p></div>
      <div className="focus-layout"><div className="focus-list">{item.focus.map((f, i) => <article className="focus-row" key={f.title}><span>0{i + 1}</span><div><h3>{f.title}</h3><p>{f.text}</p></div></article>)}</div><aside className="focus-aside"><span className="aside-symbol">{item.symbol}</span><span className="aside-kicker">AREAS OF INTEREST</span><p>{item.tags.join("  ·  ")}</p><div className="aside-rule"/><span className="aside-foot">{item.aside}</span></aside></div>
    </section>
    <section className="section patterns-section"><div className="section-heading"><div><Eyebrow>{item.slug === "research" ? "Research framing" : "Architecture notes"}</Eyebrow><h2>{item.slug === "research" ? <>Questions for<br/><em>discovery.</em></> : <>Patterns with<br/><em>purpose.</em></>}</h2></div><p>{item.slug === "research" ? "These topic framings organize the areas of interest supplied for this portfolio. They do not describe completed projects or publications." : "These anonymised examples describe design approaches, not disclosed client work. Details stay at the level of reusable architecture."}</p></div><div className="pattern-grid">{item.patterns.map((pattern, index) => <PatternCard item={pattern} index={index} key={pattern.title}/>)}</div></section>
    <section className="cta-band"><div><Eyebrow>Continue the conversation</Eyebrow><h2>Thoughtful systems<br/>start with a <em>question.</em></h2></div><a className="button button-light" href="mailto:manjubluemoon@gmail.com">Get in touch <span aria-hidden="true">↗</span></a></section>
  </>;
}

function HomePage() {
  useEffect(() => {
    document.title = "Manjunatha Gowda — Architecture & Research";
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", "Manjunatha Gowda — enterprise cloud, digital workplace, identity and endpoint architecture, with a research portfolio across materials and intelligent computing.");
  }, []);
  return <><Hero title={flagship.hero} lead={flagship.lead} label={flagship.label} number="01"/><DestinationGrid/><VisualFeature/><CareerProfile/><Principles/><section className="cta-band home-cta"><div><Eyebrow>A considered point of view</Eyebrow><h2>Design for change.<br/><em>Build for people.</em></h2></div><a className="button button-light" href="mailto:manjubluemoon@gmail.com">Let’s connect <span aria-hidden="true">↗</span></a></section></>;
}

function Footer() { return <footer className="site-footer"><Link className="footer-brand" to="/"><Mark/><span>MG</span></Link><p>Architecture for connected work<br/>and curious minds.</p><div className="footer-links"><a href="mailto:manjubluemoon@gmail.com">Email <span aria-hidden="true">↗</span></a><NavLink to="/research">Research <span aria-hidden="true">↗</span></NavLink></div><small>© {new Date().getFullYear()} Manjunatha Gowda</small></footer>; }

function NotFound() { return <main className="not-found"><Eyebrow>Page not found</Eyebrow><h1>Let’s find<br/><em>the right path.</em></h1><Link className="button button-dark" to="/">Back to overview <span aria-hidden="true">→</span></Link></main>; }

function AppShell() { return <><Header/><main><Routes><Route path="/" element={<HomePage/>}/>{destinations.map((item)=><Route key={item.slug} path={`/${item.slug}`} element={<DestinationPage item={item}/>}/>) }<Route path="*" element={<NotFound/>}/></Routes></main><Footer/></>; }

export default function App() { return <BrowserRouter><AppShell/></BrowserRouter>; }
