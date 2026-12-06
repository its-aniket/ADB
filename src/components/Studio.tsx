'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Logo from './Logo';
import BrandIntro from './BrandIntro';
import EnquiryForm from './EnquiryForm';
import Expertise from './Expertise';
import VisionWrapperCredit from './VisionWrapperCredit';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowUp, ChevronLeft, ChevronRight, X, Menu } from 'lucide-react';
import FlowHero from './flow/FlowHero';
import flowStyles from './flow/FlowHero.module.css';

type Work = { image: string; title: string; category: string; description: string; gallery?: string[] };
const works: Work[] = [
  { image: 'p9-Image276.jpg', title: 'A place for perspective', category: 'Meeting spaces', description: 'Natural light, warm timber and a considered setting for conversation.' },
  { image: 'p11-Image297.jpg', title: 'Room to do your best work', category: 'Workplaces', description: 'Open workspaces shaped by light, greenery and a clear material palette.' },
  { image: 'p5-Image221.jpg', title: 'Beyond the desk', category: 'Social spaces', description: 'Informal spaces that bring a different rhythm to the working day.' },
  { image: 'p12-Image304.jpg', title: 'Details that make a difference', category: 'Meeting spaces', description: 'Layered lighting and carefully resolved finishes for focused meetings.' },
  { image: 'p8-Image263.jpg', title: 'A little closer to nature', category: 'Workplaces', description: 'Daylit interiors with planting integrated into everyday work.' },
  { image: 'p6-Image236.jpg', title: 'Space for a new idea', category: 'Social spaces', description: 'A collaborative corner with character and a sense of possibility.' },
  { image: '/images/interior-resedential/10.jpg', title: 'A home, thoughtfully layered', category: 'Residential', description: 'A residential collection exploring warm living spaces, a detailed dining area and personal rooms.', gallery: ['10','1','3','8','11','12','13','7','9'].map(n => `/images/interior-resedential/${n}.jpg`) },
  { image: '/images/interior-office/14.jpg', title: 'A warmer welcome', category: 'Social spaces', description: 'A lounge collection with upholstered seating, illuminated arches and carefully detailed finishes.', gallery: ['14','2','22'].map(n => `/images/interior-office/${n}.jpg`) },
  { image: '/images/interior-office/13.jpg', title: 'Around the table', category: 'Meeting spaces', description: 'Meeting-room views with geometric lighting, generous tables and a warm feature wall.', gallery: ['13','19','21'].map(n => `/images/interior-office/${n}.jpg`) },
  { image: '/images/interior-office/23.jpg', title: 'Space to work together', category: 'Workplaces', description: 'Open-office views bringing together shared workstations, color and spaces to pause.', gallery: ['23','24','25','6','7','3'].map(n => `/images/interior-office/${n}.jpg`) },
];
const imagePath = (file: string) => file.startsWith('/') ? file : `/images/interiors/${file}`;
const clients = [
  { name: 'BNY Software', logo: 'bny.svg' },
  { name: 'WNS Global', logo: 'wns.svg' },
  { name: 'L&T Mindtree · now LTM', logo: 'ltm.svg' },
  { name: 'HNIMR · Management & Research', logo: 'hnimr.png' },
  { name: 'BNCA', logo: 'bnca.png' },
  { name: 'Concentric AI', logo: 'concentric-ai.png' },
  { name: 'WIPRO PARI', logo: 'wipro-pari.png' },
];

export default function Studio() {
  const [introComplete, setIntroComplete] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const revealHero = useCallback(() => setHeroReady(true), []);
  const finishIntro = useCallback(() => { setHeroReady(true); setIntroComplete(true); }, []);
  const [serviceLinesVisible, setServiceLinesVisible] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogClosing, setDialogClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<(typeof works)[number] | null>(null);
  const gallery = selected ? selected.gallery ?? [selected.image] : [];
  const changeImage = (direction: number) => setGalleryIndex(index => (index + direction + gallery.length) % gallery.length);
  const dialog = useRef<HTMLDialogElement>(null);
  const revealedElements = useRef(new WeakSet<Element>());
  useEffect(() => { if (selected) dialog.current?.showModal(); }, [selected]);
  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [selected]);
  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);
  useEffect(() => {
    if (!introComplete || reduceMotion || !('IntersectionObserver' in window)) return;
    const elements = document.querySelectorAll<HTMLElement>('.section-heading > *, .team h2, .team-intro, .team-grid h3, .team-grid p, .contact-heading > *, .quality-note > *, .client-note, .enquiry-intro > *, .contact-bottom > p');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach((element, index) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.style.setProperty('--reveal-delay', `${(index % 2) * 80}ms`);
      element.classList.add('reveal-ready');
      observer.observe(element);
    });
    return () => { observer.disconnect(); elements.forEach(element => element.classList.remove('reveal-ready', 'is-revealed')); };
  }, [reduceMotion, introComplete]);
  useEffect(() => {
    if (!introComplete || reduceMotion || !('IntersectionObserver' in window)) return;
    const lines = document.querySelectorAll<HTMLElement>('.filters, .team-grid > div, .contact-bottom, .enquiry-layout, .text-link');
    const media = document.querySelectorAll<HTMLElement>('.work-image, .team-portrait, .client-logo');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        revealedElements.current.add(entry.target);
        entry.target.classList.add('motion-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    const observeEntrance = (element: HTMLElement) => {
      if (revealedElements.current.has(element)) element.classList.add('motion-visible');
      else observer.observe(element);
    };
    lines.forEach(element => { element.classList.add('draw-ready'); observeEntrance(element); });
    media.forEach((element, index) => {
      element.style.setProperty('--entrance-delay', `${(index % 2) * 90}ms`);
      element.classList.add('media-ready');
      observeEntrance(element);
    });
    return () => {
      observer.disconnect();
      [...lines, ...media].forEach(element => {
        element.classList.remove('draw-ready', 'media-ready', 'motion-visible');
        element.style.removeProperty('--entrance-delay');
      });
    };
  }, [reduceMotion, filter, introComplete]);
  const closeDialog = () => {
    if (closeTimer.current) return;
    if (reduceMotion) { dialog.current?.close(); setSelected(null); return; }
    setDialogClosing(true);
    closeTimer.current = setTimeout(() => {
      dialog.current?.close(); setSelected(null); setDialogClosing(false); closeTimer.current = null;
    }, 350);
  };
  return <>
    <BrandIntro onReveal={revealHero} onComplete={finishIntro}/>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <Logo/>
      <nav aria-label="Main navigation" className={menuOpen ? 'navigation is-open' : 'navigation'}>
        {[['Approach', '#spaces'], ['The studio', '#studio'], ['Selected work', '#work'], ['Our expertise', '#expertise']].map(([label, href]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={16}/></a>
      </nav>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <main id="main" data-intro-ready={introComplete} data-hero-ready={heroReady}>
      <FlowHero ready={heroReady} />
      <div className={flowStyles.serviceStrip}>
        <motion.section className="hero-services" aria-labelledby="hero-services-title" data-lines-visible={introComplete && serviceLinesVisible} onViewportEnter={() => setServiceLinesVisible(true)} viewport={{ once: true, amount: 0.15 }}>
          <h2 id="hero-services-title">Our services</h2>
          <div className="hero-services-grid">
            <div className="hero-service">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><motion.path initial={{ pathLength: 0, opacity: 0 }} whileInView={introComplete || reduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: reduceMotion ? 0 : 1.4, ease: 'easeInOut' }} d="M7 42V15L25 5v37M19 42V25l22-12v29M13 42h21M19 28l13-7"/></svg>
              <h3>Architectural</h3>
              <ul>{['Concept', 'Planning', 'Design', 'Execution'].map(item => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="hero-service">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><motion.path initial={{ pathLength: 0, opacity: 0 }} whileInView={introComplete || reduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: reduceMotion ? 0 : 1.4, delay: reduceMotion ? 0 : 0.15, ease: 'easeInOut' }} d="M4 24 24 5l20 19v18H29V26h15M4 24v18h15"/></svg>
              <h3>Interior</h3>
              <ul>{['Residential', 'Commercial', 'Turnkey'].map(item => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="hero-service">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><motion.path initial={{ pathLength: 0, opacity: 0 }} whileInView={introComplete || reduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: reduceMotion ? 0 : 1.4, delay: reduceMotion ? 0 : 0.3, ease: 'easeInOut' }} d="M5 32V20h15V6h12v14h11v12H32v10H20V32H5Zm15-12v12m12-12v12M20 11h12M8 20v12m31-12v12"/></svg>
              <h3>Coordination</h3>
              <ul>{['HVAC', 'Electrical', 'Plumbing', 'Fire'].map(item => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="hero-service">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><motion.path initial={{ pathLength: 0, opacity: 0 }} whileInView={introComplete || reduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: reduceMotion ? 0 : 1.4, delay: reduceMotion ? 0 : 0.45, ease: 'easeInOut' }} d="M15 6h27v27H24M15 6v18H5v18h19V24h10V14H23M15 24h9"/></svg>
              <h3><abbr title="Project Management Consultancy">PMC</abbr></h3>
              <ul>{['Planning', 'Coordination', 'Quality', 'Execution'].map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </motion.section>
      </div>
      <section id="work" className="work-section section-wrap">
        <div className="section-intro"><div className="section-heading"><div><p className="eyebrow">SELECTED SPACES</p><h2>Work, <em>with feeling.</em></h2></div><p>A closer look at the spaces<br/>and details in our portfolio.</p></div></div>
        <div className="filters" aria-label="Filter portfolio">{['All', 'Workplaces', 'Meeting spaces', 'Social spaces', 'Residential'].map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}{category === 'All' && <sup>{String(works.length).padStart(2, '0')}</sup>}</button>)}</div>
        <motion.div layout={!reduceMotion} className="work-grid" transition={{ duration: reduceMotion ? 0 : .35 }}><AnimatePresence initial={false} mode="popLayout">{works.filter(work => filter === 'All' || work.category === filter).map((work) => <motion.button layout={!reduceMotion} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .24, layout: { duration: reduceMotion ? 0 : .35 } }} className="work-card" key={work.image} onClick={() => { setGalleryIndex(0); setSelected(work); }} aria-label={`View ${work.title}`}><div className="work-image"><Image src={imagePath(work.image)} alt={work.description} fill sizes="(max-width: 700px) 100vw, 50vw"/><span className="collection-count">{work.gallery ? `${work.gallery.length} photos` : 'View space'}</span><span className="image-arrow"><ArrowUpRight size={24}/></span></div><div className="work-caption"><h3>{work.title}</h3><span>{work.category}</span></div></motion.button>)}</AnimatePresence></motion.div>
      </section>
      <Expertise />
      <section className="clients section-wrap" aria-labelledby="clients-title"><div className="section-heading"><div><p className="eyebrow">OUR CLIENTS</p><h2 id="clients-title">In good <em>company.</em></h2></div><p>Commercial experience across workplaces,<br/>education and industry.</p></div><div className="client-grid">{clients.map(client => <div className={`client-name${client.logo ? ' has-logo' : ''}`} key={client.name}>{client.logo && <div className="client-logo"><Image src={`/images/clients/${client.logo}`} alt={`${client.name} logo`} width={180} height={70} unoptimized/></div>}<span>{client.name}</span></div>)}</div><p className="client-note">Further project details are available on request, subject to confidentiality.</p></section>
      <section className="team section-wrap"><p className="eyebrow section-label">PERSONAL ATTENTION</p><div><h2>Good work starts<br/>with <em>good people.</em></h2><p className="team-intro">A direct conversation. A shared understanding.<br/>Your project, with the people who care for it.</p><div className="team-grid"><div><div className="team-portrait"><Image src="/images/interior_designer.jpg" alt="Prajakta Kulkarni, Principal Interior Designer" width={480} height={560} sizes="(max-width: 700px) 45vw, 25vw"/></div><h3>Prajakta Kulkarni</h3><p>Principal Interior Designer</p><a href="tel:+919823131050">+91 98231 31050 <ArrowUpRight size={16}/></a></div><div><div className="team-portrait"><Image src="/images/interior%20designer%202.jpeg" alt="Bhairavi Shevade, Principal Interior Designer" width={480} height={560} sizes="(max-width: 700px) 45vw, 25vw"/></div><h3>Bhairavi Shevade</h3><p>Principal Interior Designer</p><a href="tel:+919307928110">+91 93079 28110 <ArrowUpRight size={16}/></a></div></div></div></section>
      <section id="contact" className="contact section-wrap"><p className="eyebrow">LET’S MAKE SOMETHING CONSIDERED.</p><div className="contact-heading"><h2>Your next space.<br/><em>Let’s talk.</em></h2><a href="tel:+919823131050" className="contact-circle" aria-label="Call Prajakta Kulkarni to discuss your project"><ArrowUpRight/></a></div><div className="contact-bottom"><p>Tell us what you have in mind.<br/>We’ll find the right way forward, together.</p><div><span className="eyebrow">START A CONVERSATION</span><a href="tel:+919823131050">+91 98231 31050</a><a href="tel:+919307928110">+91 93079 28110</a></div></div><EnquiryForm/></section>
    </main>
    <footer><div className="site-footer"><Logo/><p>Spaces. Design. Coordination.</p><span>© {new Date().getFullYear()} SETU Design Concepts</span><a href="#main">Back to top <ArrowUp size={13} aria-hidden="true"/></a></div><VisionWrapperCredit/></footer>
    <dialog onKeyDown={event => { if (gallery.length > 1 && event.key === 'ArrowRight') { event.preventDefault(); changeImage(1); } if (gallery.length > 1 && event.key === 'ArrowLeft') { event.preventDefault(); changeImage(-1); } }} ref={dialog} className={`project-dialog${dialogClosing ? ' is-closing' : ''}`} onCancel={event => { event.preventDefault(); closeDialog(); }} aria-label={selected?.title || 'Portfolio image'} onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) closeDialog(); }}>{selected && <div className="dialog-inner"><button className="dialog-close" onClick={closeDialog} aria-label="Close project"><X/></button><div className="dialog-image"><Image key={gallery[galleryIndex]} src={imagePath(gallery[galleryIndex])} alt={`${selected.title} — image ${galleryIndex + 1} of ${gallery.length}`} fill sizes="90vw" style={{objectFit: 'contain'}}/></div>{gallery.length > 1 && <div className="gallery-controls"><button aria-label="Previous photo" onClick={() => changeImage(-1)}><ChevronLeft size={20}/></button><span aria-live="polite" aria-atomic="true">{galleryIndex + 1} / {gallery.length}</span><button aria-label="Next photo" onClick={() => changeImage(1)}><ChevronRight size={20}/></button></div>}<div className="dialog-caption"><p className="eyebrow">{selected.category}</p><h2>{selected.title}</h2><p>{selected.description}</p></div></div>}</dialog>
  </>;
}




