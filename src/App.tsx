import { useState } from 'react';
import './App.css';
import profile from './assets/reshma-profile-2.JPG';
import whoosh from './assets/whoosh-rectangle.png';
import assetz from './assets/assetz-rectangle.png';
import bound from './assets/bound-rectangle.png';
import shibui from './assets/66shibui-square.png';
import gits from './assets/gits-square.png';
import luxe from './assets/luxehouse-square.png';
import LINKS from './constants/links';

const projects = [
  { name: 'Whoosh Car Finance', type: 'React & APIs', image: whoosh, detail: 'Responsive finance application interfaces, reusable React components and REST API integration.', stack: 'React · TypeScript · Vite', url: 'https://whooshcarfinance.co.uk' },
  { name: 'Assetz Property', type: 'Frontend & UI', image: assetz, detail: 'Responsive real estate interfaces, analytics integrations and web performance optimization.', stack: 'HTML · CSS · JavaScript', url: 'https://www.assetzproperty.com' },
  { name: 'Bound India', type: 'Websites', image: bound, detail: 'A responsive, content-focused website experience built for consistency across devices.', stack: 'Responsive UI' },
  { name: '66 Shibui', type: 'Websites', image: shibui, detail: 'A visually led client website and brand experience.', stack: 'Frontend · UI' },
  { name: 'Gits', type: 'Websites', image: gits, detail: 'A client website with a focus on content presentation and usable interfaces.', stack: 'Web Development' },
  { name: 'LuxeHouse', type: 'Websites', image: luxe, detail: 'A polished digital experience from my wider portfolio of client work.', stack: 'Frontend · UI' }
];
const expertise = [
  ['Frontend & UI', 'HTML5, CSS3, JavaScript ES6+, responsive design, Bootstrap, Tailwind CSS, SASS and jQuery.'],
  ['React & Integrations', 'React, working knowledge of TypeScript, REST APIs, JSON, Git, GitHub and Postman.'],
  ['WordPress & CMS', 'WordPress, themes, plugins, Elementor, PHP, Laravel and content management.'],
  ['Email Development', 'Responsive HTML emails, Zoho Campaigns, Mailchimp, newsletters and list hygiene.'],
  ['SEO & Performance', 'Lighthouse, GTmetrix, technical SEO, GA4, GTM, Meta Pixel and accessibility.'],
  ['Design & AI Workflows', 'Figma, ChatGPT, Claude, Lovable, Relume and AI-assisted prototyping with human review.']
];
const filters = ['All', 'React & APIs', 'Frontend & UI', 'Websites'];

export default function App() {
  const [filter, setFilter] = useState('All');
  const [menu, setMenu] = useState(false);
  const visible = filter === 'All' ? projects : projects.filter(p => p.type === filter);
  return <div className="portfolio">
    <header className="topbar"><div className="wrap navrow">
      <a className="wordmark" href="#home">Reshma<span>.</span> Lihe</a>
      <button className="menu-button" type="button" aria-expanded={menu} aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? 'Close ×' : 'Menu ☰'}</button>
      <nav className={menu ? 'navigation open' : 'navigation'} aria-label="Main navigation">
        {['About','Expertise','Projects','Experience','Contact'].map(x => <a href={'#'+x.toLowerCase()} key={x} onClick={() => setMenu(false)}>{x}</a>)}
      </nav>
    </div></header>
    <main>
      <section className="wrap hero" id="home"><div className="hero-copy">
        <p className="eyebrow">FRONTEND · UI · WEB DEVELOPMENT</p>
        <h1>Digital experiences, <em>thoughtfully built.</em></h1>
        <p className="lead">Hi, I'm <strong>Reshma Lihe</strong> — a Senior Frontend & Web Developer with 5+ years of experience creating responsive, accessible and performance-focused websites and interfaces.</p>
        <div className="actions"><a className="button primary" href="#projects">Explore my work ↗</a><a className="button outline" href="#contact">Get in touch ↗</a></div>
        <div className="metrics"><div><strong>5+</strong><span>Years of experience</span></div><div><strong>70+</strong><span>Web interfaces & projects</span></div></div>
      </div><div className="portrait"><img src={profile} alt="Reshma Lihe" /></div></section>
      <section className="section muted" id="about"><div className="wrap split"><div><p className="eyebrow">01 / ABOUT</p><h2>More than <em>just code.</em></h2></div><div className="body-copy"><p>I build digital experiences that balance thoughtful design, practical functionality and business goals. My work spans web applications, responsive websites, WordPress solutions, email development and third-party integrations.</p><p>I enjoy turning Figma designs and complex requirements into intuitive, fast, maintainable interfaces.</p><a className="inline-link" href={LINKS.github} target="_blank" rel="noreferrer">Explore my GitHub ↗</a></div></div></section>
      <section className="section" id="expertise"><div className="wrap"><p className="eyebrow">02 / EXPERTISE</p><div className="section-head"><h2>One developer. <em>Many capabilities.</em></h2><p>From design handoff to development, launch and ongoing optimization.</p></div><div className="expertise-grid">{expertise.map(([name,desc],i) => <article className="expertise-card" key={name}><span className="index">0{i+1}</span><h3>{name}</h3><p>{desc}</p></article>)}</div></div></section>
      <section className="section muted" id="projects"><div className="wrap"><p className="eyebrow">03 / SELECTED WORK</p><div className="section-head"><h2>Work that <em>speaks for itself.</em></h2><p>A selection of real client projects, with original project imagery.</p></div><div className="filters" role="group" aria-label="Project category">{filters.map(f => <button key={f} type="button" aria-pressed={filter===f} className={filter===f?'filter selected':'filter'} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="projects-grid">{visible.map(p => <article className="project" key={p.name}><div className="project-photo"><img src={p.image} alt={p.name+' website preview'} loading="lazy"/></div><div className="project-text"><span className="eyebrow">{p.type}</span><h3>{p.name}</h3><p>{p.detail}</p><div className="project-bottom"><small>{p.stack}</small>{p.url && <a href={p.url} target="_blank" rel="noreferrer" aria-label={'Visit '+p.name}>View site ↗</a>}</div></div></article>)}</div></div></section>
      <section className="section" id="experience"><div className="wrap split"><div><p className="eyebrow">04 / EXPERIENCE</p><h2>Built through <em>real work.</em></h2><p className="body-copy">Hands-on development, client collaboration, performance improvements and technical problem-solving.</p></div><div className="career"><article><span>2021 — Present</span><div><h3>Senior Frontend Developer</h3><p className="company">Infozzle Software Solutions</p><p>Frontend development, project delivery, performance optimization, team guidance and client collaboration.</p></div></article></div></div></section>
      <section className="section muted" id="contact"><div className="wrap contact"><p className="eyebrow">05 / CONTACT</p><h2>Let's build something <em>meaningful.</em></h2><p>Open to frontend, UI, WordPress and web development opportunities.</p><a className="button primary" href={'mailto:'+LINKS.email}>Say hello ↗</a><div className="social"><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={LINKS.codepen} target="_blank" rel="noreferrer">CodePen ↗</a></div></div></section>
    </main><footer><div className="wrap footer-inner"><span>© {new Date().getFullYear()} Reshma Lihe</span><a href="#home">Back to top ↑</a></div></footer>
  </div>;
}
