"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Menu, X, Globe, LayoutDashboard, Bot, BarChart3, MessageCircle } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WA_DISPLAY = "+256 746 838 046";
const WA_LINK = "https://wa.me/256746838046?text=Hello%20DevBytes%20Technologies%2C%20I%27d%20like%20to%20discuss%20a%20project.";

const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    id: "websites",
    icon: Globe,
    number: "01",
    title: "Website Design & Development",
    lead: "Your website should do more than look good. It should help customers discover your business, understand what you offer and take action.",
    examples: ["Business websites", "E-commerce websites", "Booking websites", "School websites", "Hotel and restaurant websites", "Custom web applications"],
    image: "/assets/devbytes/website-development/corporate-website-preview.webp",
    alt: "A premium corporate website homepage displayed on a monitor in a modern office.",
  },
  {
    id: "systems",
    icon: LayoutDashboard,
    number: "02",
    title: "Business Management Systems",
    lead: "Bring important business operations into one organised system.",
    examples: ["School management systems", "Clinic and hospital management", "Inventory management", "Customer relationship management", "Hotel and booking management", "HR and employee management", "Custom business platforms"],
    image: "/assets/devbytes/hero/professional-software-dashboard.webp",
    alt: "A clean business operations dashboard displayed on a desktop monitor.",
  },
  {
    id: "automation",
    icon: Bot,
    number: "03",
    title: "Automation & AI Solutions",
    lead: "Reduce repetitive work and make everyday processes easier to manage.",
    examples: ["Workflow automation", "AI business assistants", "Appointment automation", "Business process integrations", "Automated notifications", "Automated reporting"],
    image: "/assets/devbytes/hero/digital-workstation.webp",
    alt: "A modern software workstation with a monitor and laptop on a warm wood desk.",
  },
  {
    id: "data",
    icon: BarChart3,
    number: "04",
    title: "Data Analytics & Intelligence",
    lead: "Turn business information into insights that support better decisions.",
    examples: ["Business performance dashboards", "Sales analysis", "Data visualisation", "Reporting systems", "Predictive analytics", "Machine learning solutions"],
    image: "/assets/devbytes/hero/digital-operations-team.webp",
    alt: "A diverse team reviews an operations dashboard in a bright modern office.",
  },
];

const industries = [
  { name: "Salons & beauty", note: "Bookings, client care and a polished online presence.", image: "/assets/devbytes/website-development/salon-website-preview.webp", alt: "A salon website with an elegant haircare image and booking interface on a monitor." },
  { name: "Education", note: "School websites and systems that keep learning organised.", image: "/assets/devbytes/website-development/school-website-preview.webp", alt: "A school admissions website with campus photography displayed on a laptop." },
  { name: "Hotels & hospitality", note: "Reservations and guest experiences that feel effortless.", image: "/assets/devbytes/website-development/hotel-website-preview.webp", alt: "A boutique hotel booking website featuring a suite and reservation controls." },
  { name: "Restaurants", note: "Menus, orders and operations that flow smoothly.", image: "/assets/devbytes/website-development/restaurant-website-preview.webp", alt: "An elegant restaurant digital menu with food photography displayed on a tablet." },
  { name: "Healthcare", note: "Patient, appointment and clinic workflows made clearer.", image: "/assets/devbytes/hero/efficient-business-environment.webp", alt: "A hotel manager uses a tablet while staff welcome guests in a contemporary lobby." },
  { name: "Professional services", note: "Credible digital experiences that build trust.", image: "/assets/devbytes/website-development/corporate-website-preview.webp", alt: "A premium corporate website homepage displayed on a monitor in a modern office." },
];

const work = [
  { label: "Business websites", title: "Websites that turn visitors into customers", copy: "Clear, fast, professional web experiences built around real business goals.", image: "/assets/devbytes/website-development/restaurant-website-preview.webp", alt: "An elegant restaurant digital menu with food photography displayed on a tablet." },
  { label: "Booking platforms", title: "Experiences that make action easy", copy: "From reservations to enquiries, we design digital journeys that feel simple for customers.", image: "/assets/devbytes/website-development/hotel-website-preview.webp", alt: "A boutique hotel booking website featuring a suite and reservation controls." },
  { label: "Operations systems", title: "One place for the work that matters", copy: "Custom platforms that bring bookings, records, teams and processes together.", image: "/assets/devbytes/hero/professional-software-dashboard.webp", alt: "A clean business operations dashboard displayed on a desktop monitor." },
  { label: "Analytics dashboards", title: "Insight you can act on", copy: "Dashboards and reporting that make business information useful.", image: "/assets/devbytes/hero/digital-operations-team.webp", alt: "A diverse team reviews an operations dashboard in a bright modern office." },
];

const steps = [
  { n: "01", title: "Understand", copy: "We learn about your business, challenges and goals." },
  { n: "02", title: "Plan", copy: "We identify the right solution and agree on the direction." },
  { n: "03", title: "Design & Build", copy: "We develop a solution around your actual needs." },
  { n: "04", title: "Launch & Improve", copy: "We help you move forward with a solution designed to grow with your business." },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Site() {
  const page = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-splash", { y: 40, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 1.4, ease: "power3.out", delay: 0.25 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      ScrollTrigger.matchMedia({
        "(min-width: 901px)": () => {
          const pins = gsap.utils.toArray<HTMLElement>(".h-pin");
          pins.forEach((pin) => {
            const track = pin.querySelector<HTMLElement>(".h-track");
            if (!track) return;
            const getDistance = () => Math.max(0, track.scrollWidth - pin.querySelector<HTMLElement>(".h-viewport")!.clientWidth);
            gsap.to(track, {
              x: () => -getDistance(),
              ease: "none",
              scrollTrigger: {
                trigger: pin,
                start: "top top+=78",
                end: () => `+=${Math.max(200, getDistance())}`,
                pin: true,
                scrub: 0.7,
                invalidateOnRefresh: true,
                anticipatePin: 1,
              },
            });
          });
          return () => {};
        },
        "(max-width: 900px)": () => {
          gsap.utils.toArray<HTMLElement>(".h-track").forEach((t) => { t.style.transform = ""; });
          return () => {};
        },
      });
    }, page);
    return () => ctx.revert();
  }, [reduce]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const ActiveIcon = services[activeService].icon;

  return (
    <main ref={page} id="home" className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="nav-wrap">
        <a className="brand" href="#home" aria-label="DevBytes Technologies home">
          <span className="brand-mark" aria-hidden="true">D<span>.</span></span>
          <span className="brand-name">DEVBYTES<span>TECHNOLOGIES</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="nav-cta" href="#contact">Let&apos;s Talk <ArrowUpRight size={15} aria-hidden="true" /></a>
        <button className="mobile-menu" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-nav">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav id="mobile-nav" className="mobile-panel" aria-label="Mobile" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}>
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                <span>{item.label}</span><ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
            <a className="mobile-panel-cta" href={WA_LINK} onClick={closeMenu} target="_blank" rel="noopener noreferrer">
              <span>Let&apos;s Talk</span><ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      <div id="main-content">
        {/* HERO */}
        <section className="hero section-shell" aria-label="Introduction">
          <video className="hero-video" autoPlay loop muted playsInline preload="metadata" poster="/assets/devbytes/hero/business-technology-environment.webp" aria-hidden="true" tabIndex={-1}>
            <source src="/DevBytes_Technologies_10s_Commercial.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />

          <div className="hero-inner">
            <div className="hero-copy">
              <motion.p className="eyebrow" initial={reduce ? false : { opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                <span className="status-dot" aria-hidden="true" /> DIGITAL SOLUTIONS FOR AMBITIOUS BUSINESSES
              </motion.p>
              <motion.h1 initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } } }}>
                <motion.span className="hero-line" variants={reveal}>Your business</motion.span>
                <motion.span className="hero-line" variants={reveal}>deserves <em>more time.</em></motion.span>
              </motion.h1>
              <motion.p className="hero-description" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.7 }}>
                We build digital solutions that take unnecessary work off your hands, simplify everyday operations and help your business move forward.
              </motion.p>
              <motion.div className="hero-actions" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}>
                <a className="button button-primary" href={WA_LINK} target="_blank" rel="noopener noreferrer">
                  Let&apos;s talk about your business <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="text-link" href="#services">
                  Explore what we build <ArrowDownRight size={17} aria-hidden="true" />
                </a>
              </motion.div>
              <div className="hero-proof frame-corners">
                <span className="corner tl" aria-hidden="true" /><span className="corner tr" aria-hidden="true" /><span className="corner bl" aria-hidden="true" /><span className="corner br" aria-hidden="true" />
                <span>Websites</span><span className="proof-dot" aria-hidden="true" />
                <span>Business systems</span><span className="proof-dot" aria-hidden="true" />
                <span>Automation</span><span className="proof-dot" aria-hidden="true" />
                <span>Data intelligence</span>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-splash-wrap">
                <Image className="hero-splash" src="/dashboard-hero-splash-transparent-final.png" alt="" width={2368} height={1680} priority sizes="(max-width: 900px) 92vw, 46vw" />
              </div>
              <div className="hero-float-note frame-corners">
                <span className="corner tl" aria-hidden="true" /><span className="corner tr" aria-hidden="true" /><span className="corner bl" aria-hidden="true" /><span className="corner br" aria-hidden="true" />
                <span className="hero-float-label">BUILT FOR REAL WORK</span>
                <span className="hero-float-value">Simpler operations. Better outcomes.</span>
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <span>KAMPALA, UGANDA</span>
            <span>WORKING WITH BUSINESSES EVERYWHERE</span>
            <span className="hero-scroll"><span className="scroll-line" aria-hidden="true" /> SCROLL</span>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="problem section-shell section-light" aria-labelledby="problem-heading">
          <div className="problem-grid">
            <div className="problem-media" data-reveal>
              <div className="media-frame media-frame-tall frame-corners">
                <span className="corner tl" aria-hidden="true" /><span className="corner tr" aria-hidden="true" /><span className="corner bl" aria-hidden="true" /><span className="corner br" aria-hidden="true" />
                <Image src="/assets/devbytes/hero/efficient-business-environment.webp" alt="A hotel manager uses a tablet while staff welcome guests in a contemporary lobby." fill sizes="(max-width: 900px) 100vw, 46vw" className="media-img" />
              </div>
            </div>
            <div className="problem-copy" data-reveal>
              <p className="section-kicker">THE EVERYDAY CHALLENGE</p>
              <h2 id="problem-heading" className="section-title">Still doing things<br /><span className="muted">the hard way?</span></h2>
              <p className="lead">Stop doing busywork. Let software handle the repetitive stuff so your team can focus on growth.</p>
              <p className="body-text">Manual processes, scattered information and repetitive tasks take valuable time away from the work that moves your business forward.</p>
              <p className="body-text">Your business deserves better ways to work.</p>
              <div className="problem-points">
                <div className="point"><span className="point-mark" aria-hidden="true" /><div><strong>Scattered information</strong><p>Important details live in too many places.</p></div></div>
                <div className="point"><span className="point-mark" aria-hidden="true" /><div><strong>Repetitive tasks</strong><p>Time is lost on work that could run smoothly.</p></div></div>
                <div className="point"><span className="point-mark" aria-hidden="true" /><div><strong>Missed momentum</strong><p>When operations slow down, growth slows down too.</p></div></div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="services section-shell section-dark" aria-labelledby="services-heading">
          <div className="section-heading" data-reveal>
            <div>
              <p className="section-kicker">WHAT WE BUILD</p>
              <h2 id="services-heading" className="section-title">Less busywork.<br /><span className="muted">Better ways to work.</span></h2>
            </div>
            <p className="section-lead">From your first website to the systems that run your operations, we build digital solutions around the way your business works.</p>
          </div>

          <div className="service-layout">
            <div className="service-list" role="tablist" aria-label="Services">
              {services.map((s, i) => {
                const Icon = s.icon;
                return (
                  <button key={s.id} role="tab" aria-selected={activeService === i} aria-controls={`service-panel-${s.id}`} id={`service-tab-${s.id}`} className={`service-row ${activeService === i ? "active" : ""}`} onMouseEnter={() => setActiveService(i)} onFocus={() => setActiveService(i)} onClick={() => setActiveService(i)}>
                    <span className="service-row-left">
                      <span className="service-num">{s.number}</span>
                      <Icon size={18} className="service-row-icon" aria-hidden="true" />
                      <span className="service-row-title">{s.title}</span>
                    </span>
                    <ArrowUpRight size={18} className="service-row-arrow" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={activeService} id={`service-panel-${services[activeService].id}`} role="tabpanel" aria-labelledby={`service-tab-${services[activeService].id}`} className="service-panel" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 1 } : { opacity: 0, y: -10 }} transition={{ duration: 0.28 }}>
                <div className="service-panel-media frame-corners">
                  <span className="corner tl" aria-hidden="true" /><span className="corner tr" aria-hidden="true" /><span className="corner bl" aria-hidden="true" /><span className="corner br" aria-hidden="true" />
                  <Image src={services[activeService].image} alt={services[activeService].alt} fill sizes="(max-width: 900px) 100vw, 38vw" className="media-img" />
                  <div className="service-panel-media-overlay" aria-hidden="true" />
                  <div className="service-panel-badge"><ActiveIcon size={16} aria-hidden="true" /><span>{services[activeService].number} / SERVICE</span></div>
                </div>
                <div className="service-panel-body">
                  <h3>{services[activeService].title}</h3>
                  <p className="service-panel-lead">{services[activeService].lead}</p>
                  <ul className="service-examples">
                    {services[activeService].examples.map((ex) => <li key={ex}>{ex}</li>)}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section id="industries" className="industries section-light" aria-labelledby="industries-heading">
          <div className="h-pin">
            <div className="h-pin-inner section-shell">
              <div className="section-heading section-heading-row" data-reveal>
                <div>
                  <p className="section-kicker">INDUSTRIES WE SERVE</p>
                  <h2 id="industries-heading" className="section-title">Different businesses.<br /><span className="muted">Different challenges.</span></h2>
                </div>
                <p className="section-lead">Every business works differently. We take the time to understand your operations and build solutions that fit your needs.</p>
              </div>

              <div className="h-viewport" aria-label="Industries we serve">
                <div className="h-track">
                  {industries.map((ind) => (
                    <article className="industry-card" key={ind.name}>
                      <div className="industry-media">
                        <Image src={ind.image} alt={ind.alt} fill sizes="(max-width: 700px) 78vw, (max-width: 1100px) 42vw, 30vw" className="media-img" />
                        <div className="industry-overlay" aria-hidden="true" />
                        <div className="industry-body">
                          <p className="industry-name">{ind.name}</p>
                          <p className="industry-note">{ind.note}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORK / WHAT WE BUILD */}
        <section className="work section-dark" aria-labelledby="work-heading">
          <div className="h-pin">
            <div className="h-pin-inner section-shell">
              <div className="section-heading section-heading-row" data-reveal>
                <div>
                  <p className="section-kicker">WHAT WE BUILD</p>
                  <h2 id="work-heading" className="section-title">Built around real<br /><span className="muted">business needs.</span></h2>
                </div>
                <p className="section-lead">Examples of the digital experiences and systems DevBytes can create — designed around real business goals, not generic templates.</p>
              </div>

              <div className="h-viewport" aria-label="Solution examples">
                <div className="h-track h-track-work">
                  {work.map((item) => (
                    <article className="work-card" key={item.title}>
                      <div className="work-media">
                        <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 82vw, (max-width: 1100px) 58vw, 40vw" className="media-img" />
                      </div>
                      <div className="work-body">
                        <p className="work-label">{item.label}</p>
                        <h3>{item.title}</h3>
                        <p>{item.copy}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <p className="work-note">
                <span className="work-note-mark" aria-hidden="true" />
                Solution examples and concept visuals — not presented as verified client projects.
              </p>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="process section-shell section-ink" aria-labelledby="process-heading">
          <div className="process-grid">
            <div className="process-intro" data-reveal>
              <p className="section-kicker">HOW WE WORK</p>
              <h2 id="process-heading" className="section-title">A clear process.<br /><span className="muted">Solutions built around you.</span></h2>
              <p className="section-lead">Good technology starts with understanding. We keep the process focused, collaborative and practical from first conversation to launch.</p>
              <div className="process-image">
                <Image src="/assets/devbytes/hero/digital-operations-team.webp" alt="A diverse team reviews an operations dashboard in a bright modern office." fill sizes="(max-width: 900px) 100vw, 34vw" className="media-img" />
              </div>
            </div>
            <div className="steps">
              {steps.map((step) => (
                <div className="step" key={step.n} data-reveal>
                  <span className="step-num">{step.n}</span>
                  <div className="step-body">
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="about section-shell section-light" aria-labelledby="about-heading">
          <div className="about-grid">
            <div className="about-media" data-reveal>
              <div className="media-frame media-frame-tall">
                <Image src="/assets/devbytes/hero/business-technology-environment.webp" alt="A business founder works in a bright, modern studio with technology integrated naturally." fill sizes="(max-width: 900px) 100vw, 44vw" className="media-img" />
              </div>
              <div className="about-badge">
                <span className="about-badge-big">D<span>.</span></span>
                <span className="about-badge-text">Built with care.<br />Built for growth.</span>
              </div>
            </div>
            <div className="about-copy" data-reveal>
              <p className="section-kicker">ABOUT DEVBYTES</p>
              <h2 id="about-heading" className="section-title">We believe technology<br />should make work <span className="muted">easier.</span></h2>
              <p className="lead">At DevBytes Technologies, we believe good software should solve real problems.</p>
              <p className="body-text">We work with businesses to understand how they operate, identify opportunities for improvement and build digital solutions that make everyday work simpler.</p>
              <p className="body-text">Our focus is practical technology, thoughtful engineering and solutions that create lasting value.</p>
              <div className="about-values">
                <span>Practical</span>
                <span>Thoughtful</span>
                <span>Reliable</span>
                <span>Built to last</span>
              </div>
              <a className="text-link text-link-dark" href="#contact">Let&apos;s build something useful <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        {/* VIDEO STORYTELLING (video3, above footer) */}
        <section className="story-video" aria-labelledby="story-heading">
          <video className="story-video-media" autoPlay loop muted playsInline preload="none" poster="/assets/devbytes/hero/digital-workstation.webp" aria-hidden="true" tabIndex={-1}>
            <source src="/assets/videos/video3.mp4" type="video/mp4" />
          </video>
          <div className="story-overlay" aria-hidden="true" />
          <div className="story-inner section-shell">
            <p className="section-kicker section-kicker-light">A BETTER WAY TO WORK</p>
            <h2 id="story-heading" className="story-title">Spend less time managing the work.<br /><em>More time moving your business forward.</em></h2>
            <p className="story-copy">Let&apos;s build better ways for your business to work.</p>
            <a className="button button-primary" href={WA_LINK} target="_blank" rel="noopener noreferrer">Start a conversation <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact section-shell section-dark" aria-labelledby="contact-heading">
          <div className="contact-grid">
            <div className="contact-copy" data-reveal>
              <p className="section-kicker">LET&apos;S TALK</p>
              <h2 id="contact-heading" className="section-title">Tell us what&apos;s slowing<br />your business <span className="muted">down.</span></h2>
              <p className="section-lead">Have an idea, a challenge or a process you would like to improve? Let&apos;s talk about what we can build together.</p>
              <div className="contact-actions">
                <a className="button button-primary" href={WA_LINK} target="_blank" rel="noopener noreferrer">Start a conversation <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className="button button-ghost" href={WA_LINK} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /> WhatsApp us</a>
              </div>
            </div>
            <div className="contact-card frame-corners" data-reveal>
              <span className="corner tl" aria-hidden="true" /><span className="corner tr" aria-hidden="true" /><span className="corner bl" aria-hidden="true" /><span className="corner br" aria-hidden="true" />
              <p className="contact-card-label">Direct line</p>
              <a className="contact-number" href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp at ${WA_DISPLAY}`}>
                <span className="contact-number-value">{WA_DISPLAY}</span>
              </a>
              <p className="contact-card-note">WhatsApp is the fastest way to reach us. Tell us about your business and what you&apos;d like to improve.</p>
              <div className="contact-card-meta">
                <div><span className="meta-label">Based in</span><span className="meta-value">Kampala, Uganda</span></div>
                <div><span className="meta-label">Working with</span><span className="meta-value">Businesses everywhere</span></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="footer section-shell">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a className="brand" href="#home" aria-label="DevBytes Technologies home">
              <span className="brand-mark" aria-hidden="true">D<span>.</span></span>
              <span className="brand-name">DEVBYTES<span>TECHNOLOGIES</span></span>
            </a>
            <p className="footer-tagline">Better systems. Simpler work.<br />More time for what matters.</p>
            <p className="footer-small">A corporate software engineering company building practical digital solutions for ambitious businesses.</p>
          </div>
          <div className="footer-nav-col">
            <p className="footer-label">Company</p>
            <ul>{nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul>
          </div>
          <div className="footer-nav-col">
            <p className="footer-label">Services</p>
            <ul>
              <li><a href="#services">Website Development</a></li>
              <li><a href="#services">Business Systems</a></li>
              <li><a href="#services">Automation &amp; AI</a></li>
              <li><a href="#services">Data &amp; Intelligence</a></li>
            </ul>
          </div>
          <div className="footer-nav-col">
            <p className="footer-label">Contact</p>
            <ul>
              <li><a href={WA_LINK} target="_blank" rel="noopener noreferrer">{WA_DISPLAY}</a></li>
              <li><a href={WA_LINK} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
              <li><span className="footer-muted">Kampala, Uganda</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 DevBytes Technologies. All rights reserved.</p>
          <a className="back-top" href="#home">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>
    </main>
  );
}
