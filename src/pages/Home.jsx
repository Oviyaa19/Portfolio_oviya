import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight, HiCode, HiLightningBolt, HiGlobe, HiHeart } from 'react-icons/hi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import {
  SiReact, SiNodedotjs, SiMongodb, SiPython, SiAmazonwebservices,
  SiRedux, SiJavascript, SiHtml5, SiCss3, SiBootstrap, SiAntdesign,
  SiExpress, SiFlask, SiMongoose,
  SiMysql, SiWordpress, SiWoocommerce, SiGit, SiGithub,
  SiPycharm, SiPostman, SiVite, SiHostinger, SiGodaddy,
} from 'react-icons/si';
import FloatingDecorations from '../components/FloatingDecorations';
import './Home.css';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const services = [
  {
    icon: <HiCode size={24} />,
    title: 'Web Application Development',
    desc: 'Building maintainable and scalable web interfaces using React.js and modern frontend standards.'
  },
  {
    icon: <HiLightningBolt size={24} />,
    title: 'API & Backend Development',
    desc: 'Designing and building secure, scalable RESTful APIs using Node.js, Express, and Python (Flask) with real-world production use.'
  },
  {
    icon: <HiGlobe size={24} />,
    title: 'Full Stack Solutions',
    desc: 'End-to-end application development covering frontend, backend, databases, and deployment using MERN stack and Python (Flask).'
  }
];

const stats = [
  { num: '2+', label: 'Years Exp.' },
  { num: '10+', label: 'Projects' },
  { num: '5+', label: 'Certifications' },
  { num: '2', label: 'Companies' },
];

const techStack = [
  { icon: <SiReact size={24} />, name: 'React.js' },
  { icon: <SiReact size={24} />, name: 'React Native' },
  { icon: <SiRedux size={24} />, name: 'Redux' },
  { icon: <SiJavascript size={24} />, name: 'JavaScript' },
  { icon: <SiHtml5 size={24} />, name: 'HTML5' },
  { icon: <SiCss3 size={24} />, name: 'CSS3' },
  { icon: <SiBootstrap size={24} />, name: 'Bootstrap' },
  { icon: <SiAntdesign size={24} />, name: 'Ant Design' },
  { icon: <SiNodedotjs size={24} />, name: 'Node.js' },
  { icon: <SiExpress size={24} />, name: 'Express.js' },
  { icon: <SiPython size={24} />, name: 'Python' },
  { icon: <SiFlask size={24} />, name: 'Flask' },
  { icon: <HiCode size={24} />, name: 'DSA' },
  { icon: <SiMongodb size={24} />, name: 'MongoDB' },
  { icon: <SiMongoose size={24} />, name: 'Mongoose' },
  // { icon: <SiMysql size={24} />, name: 'MySQL' },
  { icon: <SiWordpress size={24} />, name: 'WordPress' },
  { icon: <SiWoocommerce size={24} />, name: 'WooCommerce' },
  { icon: <SiGit size={24} />, name: 'Git' },
  { icon: <SiGithub size={24} />, name: 'GitHub' },
  { icon: <HiCode size={24} />, name: 'VS Code' },
  { icon: <SiPycharm size={24} />, name: 'PyCharm' },
  { icon: <SiPostman size={24} />, name: 'Postman' },
  { icon: <SiVite size={24} />, name: 'Vite' },
  { icon: <SiAmazonwebservices size={24} />, name: 'AWS' },
  { icon: <SiHostinger size={24} />, name: 'Hostinger' },
  { icon: <SiGodaddy size={24} />, name: 'GoDaddy (Domain Mapping)' }
];

export default function Home() {
  return (
    <div className="page">
      {/* ===== SECTION 1: HERO ===== */}
      <section className="hero section--white">
        <div className="blob blob--pink" style={{ width: 420, height: 420, top: -120, right: -60 }} />
        <div className="blob blob--lavender" style={{ width: 300, height: 300, bottom: -80, left: -40 }} />
        <FloatingDecorations variant="dense" />

        <div className="container hero__grid">
          <motion.div className="hero__content" variants={container} initial="hidden" animate="show">
            <motion.div className="hero__badge" variants={item}>
              <HiHeart size={14} className="hero__badge-heart" />
              Available for opportunities
            </motion.div>

            <motion.h1 className="hero__title" variants={item}>
              Hi, I'm <span className="hero__name">Oviya</span>
              <br />
              <span className="hero__role">Full Stack Software Developer</span>
            </motion.h1>

            <motion.p className="hero__desc" variants={item}>
              I craft robust, scalable web applications with modern technologies.
              Passionate about clean code, intuitive design, and delivering
              impactful digital solutions.
            </motion.p>

            <motion.div className="hero__actions" variants={item}>
              <Link to="/projects" className="btn btn-primary">
                View My Work <HiArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Get In Touch <HiHeart size={14} />
              </Link>
            </motion.div>

            <motion.div className="hero__socials" variants={item}>
              <a href="https://github.com/Oviyaa19" target="_blank" rel="noopener noreferrer" className="hero__social" aria-label="GitHub"><FaGithub size={20} /></a>
              <a href="https://www.linkedin.com/in/sakthi-oviya-65707b265" target="_blank" rel="noopener noreferrer" className="hero__social" aria-label="LinkedIn"><FaLinkedinIn size={20} /></a>
            </motion.div>
          </motion.div>

          <motion.div className="hero__visual" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.4 }}>
            <div className="hero__editorial-line" />
            <span className="pin-icon" style={{ top: -8, right: 20 }}>&#9829;</span>
            <div className="hero__code-card">
              <div className="hero__code-dots">
                <span style={{ background: '#EC4899' }} />
                <span style={{ background: '#C084FC' }} />
                <span style={{ background: '#A78BFA' }} />
                <span className="hero__code-file">developer.js</span>
              </div>
              <pre className="hero__code-body"><code>{`const developer = {
  name: "Oviya",
  role: "Full Stack Dev",
  passion: "Building with love",
  skills: [
    "React", "Node.js",
    "Python", "TypeScript"
  ],
  motto: "Code with heart 💖"
};`}</code></pre>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== SECTION 2: BENTO GRID ===== */}
      <section className="section section--gray">
        <div className="container">
          <FloatingDecorations />
          <div className="section-header">
            <span className="section-label">&#9829; About & Services</span>
            <h2 className="section-title">What I bring to the table</h2>
          </div>

          <div className="bento">
            {/* About text — spans 2 columns */}
            <motion.div className="bento-item bento-span-2 glass-card home-bento__about" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h3 className="home-bento__heading">I build end-to-end web apps with love <span style={{ color: 'var(--accent)' }}>&#9829;</span></h3>
              <p>From responsive frontends with React and Next.js to robust backends with Node.js and Python — I thrive in turning complex problems into elegant solutions.</p>
              <Link to="/about" className="btn btn-outline" style={{ marginTop: 20 }}>Learn More <HiArrowRight size={16} /></Link>
            </motion.div>

            {/* Stats — spans 2 rows */}
            <motion.div className="bento-item bento-row-2 gradient-border home-bento__stats" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <h4 className="home-bento__stats-title">Impact &#10024;</h4>
              {stats.map(s => (
                <div key={s.label} className="home-bento__stat">
                  <span className="home-bento__stat-num">{s.num}</span>
                  <span className="home-bento__stat-label">{s.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Decorative code card */}
            <motion.div className="bento-item glass-card home-bento__deco" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
              <pre className="home-bento__code">
                {`<Code
  with="passion"
  by="Oviya \n 💖
/>`}
              </pre>
              {/* <pre className="home-bento__code">{'<Code\n with={love}\n 💖\n/>'}</pre> */}
            </motion.div>

            {/* 3 Service cards */}
            {services.map((s, i) => (
              <motion.div key={s.title} className="bento-item glass-card home-bento__service" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 * (i + 3) }}>
                <div className="home-bento__svc-icon">{s.icon}</div>
                <h3 className="home-bento__svc-title">{s.title}</h3>
                <p className="home-bento__svc-desc">{s.desc}</p>
              </motion.div>
            ))}

            {/* Project teaser — spans 2 columns */}
            {/* <motion.div className="bento-item bento-span-2 gradient-border home-bento__project" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}>
              <span className="pill-tag"><HiCode size={12} /> Latest Project</span>
              <h3 className="home-bento__project-title">E-Commerce Platform</h3>
              <p className="home-bento__project-desc">Full-featured e-commerce with payments, auth, and admin dashboard.</p>
              <div className="home-bento__project-tags">
                {['React', 'Node.js', 'MongoDB', 'Stripe'].map((t, i) => (
                  <span key={t} className={`pill-tag ${i % 2 ? 'pill-tag--lavender' : ''}`}>{t}</span>
                ))}
              </div>
              <Link to="/projects" className="btn btn-outline" style={{ marginTop: 16 }}>View All Projects <HiArrowRight size={16} /></Link>
            </motion.div> */}
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: TECH MARQUEE + CTA ===== */}
      <section className="section section--accent">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-label">&#9829; Tech Stack</span>
          <h2 className="section-title">Technologies I love</h2>

          <div className="marquee" style={{ margin: '32px 0' }}>
            <div className="marquee__track">
              {[...techStack, ...techStack].map((t, i) => (
                <div key={`${t.name}-${i}`} className="home-tech__item">
                  <div className="home-tech__icon">{t.icon}</div>
                  <span className="home-tech__name">{t.name}</span>
                </div>
              ))}
            </div>
          </div>

          <Link to="/contact" className="btn btn-white">
            <HiHeart size={14} /> Let's Work Together
          </Link>
        </div>
      </section>
    </div>
  );
}
