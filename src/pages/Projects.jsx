import { useState, useEffect, useCallback, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiExternalLink, HiArrowRight, HiCode, HiX, HiChevronLeft, HiChevronRight, HiPhotograph, HiHeart, HiChevronDown } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiMongoose,
  SiPython, SiFlask, SiRedux, SiStripe,
  SiJavascript, SiHtml5, SiCss3, SiBootstrap,
  SiWordpress, SiWoocommerce, SiAmazonwebservices,
} from 'react-icons/si';
import PageHeader from '../components/PageHeader';
import FloatingDecorations from '../components/FloatingDecorations';
import './Projects.css';

const iconMap = {
  React: <SiReact />, 'Node.js': <SiNodedotjs />, 'Express.js': <SiExpress />,
  MongoDB: <SiMongodb />, Mongoose: <SiMongoose />, Python: <SiPython />,
  Flask: <SiFlask />, Redux: <SiRedux />, Stripe: <SiStripe />,
  JavaScript: <SiJavascript />, HTML5: <SiHtml5 />, CSS3: <SiCss3 />,
  Bootstrap: <SiBootstrap />, WordPress: <SiWordpress />,
  WooCommerce: <SiWoocommerce />, AWS: <SiAmazonwebservices />,
};

const featured = [
  {
    num: '01',
    title: 'AI Career Portal',
    subtitle: 'MERN Stack · AI-Powered',
    description: 'An AI-powered career platform featuring resume building, career pivot exploration, and AI-driven chat support. Includes secure authentication, user profiles, and comprehensive career management features.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redux'],
    highlights: ['AI-driven chat support', 'Resume builder', 'Career pivot explorer'],
    github: 'https://github.com/Oviyaa19',
    live: 'https://ai.siw.sg/',
    gradient: 'linear-gradient(135deg, #7C3AED, #A78BFA)',
    image: '/images/ai-career-portal.jpg',
  },
  {
    num: '02',
    title: 'E-Commerce Website',
    subtitle: 'MERN Stack · Full-Stack',
    description: 'A full-featured e-commerce platform with product listings, shopping cart, secure checkout, and role-based dashboards for admin and customers. Integrated with Stripe and PayNow payment gateways with complete authentication and authorization.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express.js'],
    highlights: ['Stripe & PayNow payments', 'Role-based dashboards', 'Secure checkout flow'],
    github: 'https://github.com/Oviyaa19',
    live: null,
    gradient: 'linear-gradient(135deg, #BE185D, #EC4899)',
    image: '/images/ecommerce-website.jpg',
  },
];

const others = [
  {
    title: 'CRM Application',
    description: 'A CRM system for lead management, client tracking, and analytics dashboard. Designed for internal business operations with real-time data updates.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Oviyaa19',
    live: 'https://crm.aradiscoveries.com/',
    emoji: '\u{1F4CA}',
    size: 'wide',
    category: 'Business',
    accent: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
    accentColor: '#3B82F6',
  },
  {
    title: 'React.js Websites (20+)',
    description: 'Built 20+ responsive websites for clients across education, healthcare, marketing, and creative industries with optimized performance, modern UI/UX principles, and cross-browser compatibility.',
    tech: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    github: 'https://github.com/Oviyaa19',
    live: 'https://www.naturalsthanjavur.com/',
    emoji: '\u{1F310}',
    size: 'wide',
    category: 'Frontend and Backend',
    accent: 'linear-gradient(135deg, #EC4899, #F472B6)',
    accentColor: '#EC4899',
    sites: [
      { name: 'Smart iLab Works', url: 'https://siw.sg/' },
      { name: 'Little Ella School', url: 'https://littleella.school/' },
      { name: 'ARA Discover Marketing', url: 'https://discovermarketing.co/' },
      { name: 'MSMS TJ', url: 'https://www.msmstj.in/' },
      { name: 'Naturals Thanjavur', url: 'https://www.naturalsthanjavur.com/' },
      { name: 'Adhi Mind Wellness', url: 'https://adhimindwellnesscentre.com/' },
      { name: 'Dr. EduMed Chennai', url: 'https://dredumedchennai.com/' },
      { name: 'Timeline Studios', url: 'https://timelinestudios.in/' },
      { name: 'AdvGro Hair Potheri', url: 'https://www.adgrohairpotheri.in/' },
    ],
  },
  {
    title: 'Python Real-Time App',
    description: 'A real-time web application with live data processing using Flask. Features interactive dashboards and dynamic content updates.',
    tech: ['Python', 'Flask', 'JavaScript'],
    github: 'https://github.com/Oviyaa19',
    live: null,
    emoji: '\u{26A1}',
    size: 'normal',
    category: 'Real-Time',
    accent: 'linear-gradient(135deg, #10B981, #34D399)',
    accentColor: '#10B981',
  },
  {
    title: 'WordPress E-Commerce',
    description: 'An e-commerce site with product catalog, secure payment integration, and order management. Includes static pages for branding and SEO optimization.',
    tech: ['WordPress', 'WooCommerce', 'CSS3'],
    github: null,
    live: null,
    emoji: '\u{1F6D2}',
    size: 'wide',
    category: 'CMS',
    accent: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
    accentColor: '#8B5CF6',
  },
];

const filters = ['All', 'React', 'Node.js', 'MongoDB', 'Python', 'WordPress'];

const techUsed = [
  { name: 'React', icon: <SiReact />, color: '#61DAFB' },
  { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933' },
  { name: 'Express.js', icon: <SiExpress />, color: '#333333' },
  { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
  { name: 'Python', icon: <SiPython />, color: '#3776AB' },
  { name: 'Flask', icon: <SiFlask />, color: '#000000' },
  { name: 'Redux', icon: <SiRedux />, color: '#764ABC' },
  { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
  { name: 'WordPress', icon: <SiWordpress />, color: '#21759B' },
  { name: 'AWS', icon: <SiAmazonwebservices />, color: '#FF9900' },
];

/* ---------- Placeholder Screen Renderer ---------- */
function PlaceholderScreen({ type }) {
  switch (type) {
    case 'shop':
      return (
        <div className="pj-screen pj-screen--shop">
          <div className="pj-screen__topbar">
            <div className="pj-screen__search" />
            <div className="pj-screen__nav-pills"><span /><span /><span /></div>
          </div>
          <div className="pj-screen__product-grid">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="pj-screen__product">
                <div className="pj-screen__product-img" />
                <div className="pj-screen__product-line" />
                <div className="pj-screen__product-line pj-screen__product-line--short" />
              </div>
            ))}
          </div>
        </div>
      );
    case 'cart':
      return (
        <div className="pj-screen pj-screen--cart">
          <div className="pj-screen__topbar">
            <div className="pj-screen__heading-bar" />
          </div>
          {[1, 2, 3].map(n => (
            <div key={n} className="pj-screen__cart-item">
              <div className="pj-screen__cart-thumb" />
              <div className="pj-screen__cart-info">
                <div className="pj-screen__product-line" />
                <div className="pj-screen__product-line pj-screen__product-line--short" />
              </div>
              <div className="pj-screen__cart-price" />
            </div>
          ))}
          <div className="pj-screen__cart-total" />
        </div>
      );
    case 'dashboard':
      return (
        <div className="pj-screen pj-screen--dashboard">
          <div className="pj-screen__stat-row">
            <div className="pj-screen__stat-card" />
            <div className="pj-screen__stat-card" />
            <div className="pj-screen__stat-card" />
          </div>
          <div className="pj-screen__chart-area">
            <div className="pj-screen__chart-bars">
              {[40, 65, 45, 80, 55, 70, 90, 60].map((h, i) => (
                <div key={i} className="pj-screen__chart-bar" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="pj-screen__table-rows">
            {[1, 2, 3].map(n => <div key={n} className="pj-screen__table-row" />)}
          </div>
        </div>
      );
    case 'kanban':
      return (
        <div className="pj-screen pj-screen--kanban">
          {['To Do', 'In Progress', 'Done'].map(col => (
            <div key={col} className="pj-screen__kanban-col">
              <div className="pj-screen__kanban-header">{col}</div>
              {[1, 2, 3].slice(0, col === 'Done' ? 2 : 3).map(n => (
                <div key={n} className="pj-screen__kanban-card">
                  <div className="pj-screen__product-line" />
                  <div className="pj-screen__product-line pj-screen__product-line--short" />
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    case 'chat':
      return (
        <div className="pj-screen pj-screen--chat">
          <div className="pj-screen__chat-sidebar">
            {[1, 2, 3, 4].map(n => <div key={n} className="pj-screen__chat-contact" />)}
          </div>
          <div className="pj-screen__chat-main">
            <div className="pj-screen__chat-header" />
            <div className="pj-screen__chat-messages">
              <div className="pj-screen__chat-bubble pj-screen__chat-bubble--left" />
              <div className="pj-screen__chat-bubble pj-screen__chat-bubble--right" />
              <div className="pj-screen__chat-bubble pj-screen__chat-bubble--left pj-screen__chat-bubble--long" />
              <div className="pj-screen__chat-bubble pj-screen__chat-bubble--right" />
            </div>
            <div className="pj-screen__chat-input" />
          </div>
        </div>
      );
    case 'editor':
      return (
        <div className="pj-screen pj-screen--editor">
          <div className="pj-screen__editor-toolbar">
            <span /><span /><span /><span /><span />
          </div>
          <div className="pj-screen__editor-body">
            <div className="pj-screen__editor-line pj-screen__editor-line--title" />
            <div className="pj-screen__editor-line" />
            <div className="pj-screen__editor-line" />
            <div className="pj-screen__editor-line pj-screen__editor-line--short" />
            <div className="pj-screen__editor-line" />
            <div className="pj-screen__editor-line pj-screen__editor-line--short" />
          </div>
          <div className="pj-screen__editor-ai">
            <div className="pj-screen__editor-ai-badge">AI</div>
            <div className="pj-screen__product-line" />
          </div>
        </div>
      );
    case 'grid':
      return (
        <div className="pj-screen pj-screen--grid">
          <div className="pj-screen__topbar">
            <div className="pj-screen__heading-bar" />
            <div className="pj-screen__search" />
          </div>
          <div className="pj-screen__media-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
              <div key={n} className="pj-screen__media-item" />
            ))}
          </div>
        </div>
      );
    case 'table':
      return (
        <div className="pj-screen pj-screen--table">
          <div className="pj-screen__topbar">
            <div className="pj-screen__heading-bar" />
          </div>
          <div className="pj-screen__table-header" />
          {[1, 2, 3, 4, 5].map(n => (
            <div key={n} className="pj-screen__table-row pj-screen__table-row--full" />
          ))}
        </div>
      );
    case 'charts':
      return (
        <div className="pj-screen pj-screen--charts">
          <div className="pj-screen__stat-row">
            <div className="pj-screen__stat-card" />
            <div className="pj-screen__stat-card" />
          </div>
          <div className="pj-screen__chart-area pj-screen__chart-area--large">
            <svg viewBox="0 0 200 60" className="pj-screen__line-chart">
              <polyline points="0,50 30,35 60,42 90,20 120,28 150,10 180,18 200,5" />
            </svg>
          </div>
          <div className="pj-screen__chart-area">
            <div className="pj-screen__chart-bars">
              {[55, 80, 35, 65, 90, 45].map((h, i) => (
                <div key={i} className="pj-screen__chart-bar pj-screen__chart-bar--alt" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="pj-screen pj-screen--default">
          <HiCode size={48} />
          <span>Preview</span>
        </div>
      );
  }
}

/* ---------- Project Modal ---------- */
function ProjectModal({ project, onClose }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const screens = project?.screens || [];

  const goNext = useCallback(() => {
    setActiveIdx(prev => (prev + 1) % screens.length);
  }, [screens.length]);

  const goPrev = useCallback(() => {
    setActiveIdx(prev => (prev - 1 + screens.length) % screens.length);
  }, [screens.length]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, goNext, goPrev]);

  if (!project || screens.length === 0) return null;

  return (
    <motion.div
      className="pj-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="pj-modal__container"
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pj-modal__header">
          <div>
            <h3 className="pj-modal__title">{project.title}</h3>
            <span className="pj-modal__screen-label">{screens[activeIdx]?.label}</span>
          </div>
          <button className="pj-modal__close" onClick={onClose} aria-label="Close modal">
            <HiX size={20} />
          </button>
        </div>

        <div className="pj-modal__viewport">
          <div className="pj-modal__browser-chrome">
            <div className="pj-modal__browser-dots"><span /><span /><span /></div>
            <div className="pj-modal__browser-url">{project.live || 'https://example.com'}</div>
          </div>
          <div className="pj-modal__screen-wrapper">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                className="pj-modal__screen"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.25 }}
              >
                <PlaceholderScreen type={screens[activeIdx]?.type} />
              </motion.div>
            </AnimatePresence>
          </div>

          {screens.length > 1 && (
            <>
              <button className="pj-modal__arrow pj-modal__arrow--left" onClick={goPrev} aria-label="Previous screen">
                <HiChevronLeft size={24} />
              </button>
              <button className="pj-modal__arrow pj-modal__arrow--right" onClick={goNext} aria-label="Next screen">
                <HiChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        <div className="pj-modal__footer">
          {screens.length > 1 && (
            <div className="pj-modal__dots">
              {screens.map((s, i) => (
                <button
                  key={i}
                  className={`pj-modal__dot ${i === activeIdx ? 'pj-modal__dot--active' : ''}`}
                  onClick={() => setActiveIdx(i)}
                  aria-label={s.label}
                />
              ))}
            </div>
          )}
          <div className="pj-modal__actions">
            {/* {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn--sm">
                <FaGithub size={14} /> Source Code
              </a>
            )} */}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn--sm">
                <HiExternalLink size={14} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [modalProject, setModalProject] = useState(null);
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.05 });
  const filterRef = useRef(null);
  const [underlineStyle, setUnderlineStyle] = useState({});

  useLayoutEffect(() => {
    if (!filterRef.current) return;
    const activeBtn = filterRef.current.querySelector('.pj-filters__btn--active');
    if (activeBtn) {
      setUnderlineStyle({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      });
    }
  }, [activeFilter]);

  const allProjects = [...others];
  const filtered = activeFilter === 'All'
    ? allProjects
    : allProjects.filter(p => p.tech.includes(activeFilter));

  const closeModal = useCallback(() => setModalProject(null), []);

  return (
    <div className="page">
      <PageHeader
        label="Projects"
        title="Featured Work"
        subtitle="A curated showcase of projects that demonstrate my skills, creativity, and technical depth."
      />

      {/* ===== FEATURED — EDITORIAL SPLIT CARDS ===== */}
      <section className="section section--white" ref={ref1}>
        <div className="container">
          <FloatingDecorations />
          <div className="section-header">
            <span className="section-label">&#9829; Highlights</span>
            <h2 className="section-title">Featured projects &#10024;</h2>
            <p className="section-subtitle">Flagship builds demonstrating end-to-end development capability.</p>
          </div>

          <div className="pj-featured">
            {featured.map((p, i) => (
              <motion.div
                key={p.title}
                className={`pin-card pj-split ${i % 2 !== 0 ? 'pj-split--reverse' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                animate={inView1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                {/* Visual Side */}
                <div
                  className="pj-split__visual"
                  style={{ background: p.gradient }}
                >
                  <span className="pj-split__num">{p.num}</span>
                  {p.image ? (
                    <img src={p.image} alt={p.title} className="pj-split__image" />
                  ) : (
                    <div className="pj-split__browser">
                      <div className="pj-split__browser-dots"><span /><span /><span /></div>
                      <div className="pj-split__browser-bar" />
                      <div className="pj-split__browser-body">
                        <HiCode size={28} />
                        <span>{p.title}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Side */}
                <div className="pj-split__content">
                  <span className="pj-split__subtitle">{p.subtitle}</span>
                  <h3 className="pj-split__title">{p.title}</h3>
                  <p className="pj-split__desc">{p.description}</p>

                  <div className="pj-split__highlights">
                    {p.highlights.map(h => (
                      <span key={h} className="pj-split__highlight">
                        <HiHeart size={12} className="pj-split__highlight-icon" />
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="pj-split__tech">
                    {p.tech.map(t => (
                      <span key={t} className="pj-tag">
                        {iconMap[t] && <span className="pj-tag__icon">{iconMap[t]}</span>}
                        {t}
                      </span>
                    ))}
                  </div>

                  {p.live && (
                    <div className="pj-split__actions">
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                        <HiExternalLink size={16} /> Live Demo
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OTHER PROJECTS — STAGGERED GRID ===== */}
      <section className="section section--gray">
        <div className="container">
          <div className="section-header">
            <span className="section-label">&#9829; More Work</span>
            <h2 className="section-title">Other projects</h2>
            <p className="section-subtitle">Additional projects spanning different domains and technologies.</p>
          </div>

          <div className="pj-filters" ref={filterRef}>
            {filters.map(f => (
              <button
                key={f}
                className={`pj-filters__btn ${activeFilter === f ? 'pj-filters__btn--active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
            <span
              className="pj-filters__underline"
              style={{
                transform: `translateX(${underlineStyle.left || 0}px)`,
                width: `${underlineStyle.width || 0}px`,
              }}
            />
          </div>

          <div className="pj-editorial">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => {
                const isOpen = expandedIdx === p.title;
                return (
                  <motion.div
                    key={p.title}
                    className={`pj-editorial__item ${isOpen ? 'pj-editorial__item--open' : ''}`}
                    style={{ '--item-accent': p.accentColor }}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.35, delay: i * 0.05 }}
                  >
                    {/* Clickable row */}
                    <button
                      className="pj-editorial__row"
                      onClick={() => setExpandedIdx(isOpen ? null : p.title)}
                      aria-expanded={isOpen}
                    >
                      <span className="pj-editorial__num">0{i + 1}</span>
                      <span className="pj-editorial__emoji">{p.emoji}</span>
                      <div className="pj-editorial__info">
                        <h3 className="pj-editorial__title">{p.title}</h3>
                        <span className="pj-editorial__category">{p.category}</span>
                      </div>
                      <div className="pj-editorial__tech-preview">
                        {p.tech.slice(0, 3).map(t => (
                          <span key={t} className="pj-editorial__tech-dot">{t}</span>
                        ))}
                        {p.tech.length > 3 && (
                          <span className="pj-editorial__tech-more">+{p.tech.length - 3}</span>
                        )}
                      </div>
                      <HiChevronDown size={20} className="pj-editorial__chevron" />
                    </button>

                    {/* Expandable panel */}
                    <div className="pj-editorial__expand">
                      <div className="pj-editorial__expand-inner">
                        <div className="pj-editorial__expand-content">
                          <p className="pj-editorial__desc">{p.description}</p>
                          {p.sites && (
                            <div className="pj-editorial__sites">
                              {p.sites.map(s => (
                                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="pj-editorial__site-link">
                                  <HiExternalLink size={13} />
                                  <span>{s.name}</span>
                                </a>
                              ))}
                            </div>
                          )}
                          <div className="pj-editorial__tech-full">
                            {p.tech.map(t => (
                              <span key={t} className="pill-tag">{t}</span>
                            ))}
                          </div>
                        </div>
                        {(p.screens || p.live) && (
                          <div className="pj-editorial__expand-actions">
                            {p.screens && (
                              <button className="pj-editorial__preview-btn" onClick={() => setModalProject(p)}>
                                <HiPhotograph size={16} /> Screenshots
                              </button>
                            )}
                            {p.live && (
                              <a href={p.live} target="_blank" rel="noopener noreferrer" className="pj-editorial__action-link pj-editorial__action-link--primary">
                                <HiExternalLink size={15} /> Live Demo
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Tech marquee */}
          <div className="section-header" style={{ marginTop: 64 }}>
            <span className="section-label">&#9829; Technologies</span>
            <h2 className="section-title">Tech I love &#10024;</h2>
          </div>

          <div className="pj-tech-marquee">
            <div className="pj-tech-marquee__track">
              {[...techUsed, ...techUsed].map((t, i) => (
                <div key={`${t.name}-${i}`} className="pj-tech-chip" style={{ '--chip-color': t.color }}>
                  <span className="pj-tech-chip__icon">{t.icon}</span>
                  <span className="pj-tech-chip__name">{t.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="pj-bottom-cta glass-card">
            <p>Interested in working together? &#128150;</p>
            <div className="pj-bottom-cta__actions">
              <Link to="/contact" className="btn btn-primary">
                <HiHeart size={14} /> Get In Touch <HiArrowRight size={16} />
              </Link>
              <a href="https://github.com/Oviyaa19" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FaGithub size={16} /> View GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {modalProject && <ProjectModal project={modalProject} onClose={closeModal} />}
      </AnimatePresence>
    </div>
  );
}
