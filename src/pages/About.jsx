import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiCode, HiLightningBolt, HiPuzzle, HiTrendingUp, HiArrowRight, HiAcademicCap, HiHeart } from 'react-icons/hi';
import PageHeader from '../components/PageHeader';
import FloatingDecorations from '../components/FloatingDecorations';
import './About.css';

const strengths = [
  { icon: <HiCode size={24} />, title: 'Clean Code', desc: 'Maintainable, scalable code following best practices and design patterns.' },
  { icon: <HiLightningBolt size={24} />, title: 'Performance', desc: 'Optimizing for speed and seamless experiences across all devices.' },
  { icon: <HiPuzzle size={24} />, title: 'Problem Solving', desc: 'Breaking complex challenges into elegant, efficient solutions.' },
  { icon: <HiTrendingUp size={24} />, title: 'Continuous Growth', desc: 'Constantly learning and improving by working with real-world projects and evolving technologies.' },
];

const approach = [
  { step: '01', title: 'Understand', desc: 'Deep dive into requirements and user needs.' },
  { step: '02', title: 'Plan', desc: 'Architect scalable, performant solutions.' },
  { step: '03', title: 'Build', desc: 'Develop with modern frameworks and tests.' },
  { step: '04', title: 'Deliver', desc: 'Deploy, monitor, and iterate for impact.' },
];

const stats = [
  { num: '2+', label: 'Years Exp.' },
  { num: '10+', label: 'Projects' },
  { num: '5+', label: 'Certifications' },
  { num: '2', label: 'Companies' },
];

export default function About() {
  return (
    <div className="page">
      <PageHeader
        label="About Me"
        title="Turning ideas into digital reality"
        subtitle="A passionate developer who loves building impactful products and solving real problems."
      />

      <section className="section section--white">
        <div className="container">
          <FloatingDecorations variant="dense" />

          <div className="bento">
            {/* Summary — spans 3 columns */}
            <motion.div className="bento-item bento-span-3 glass-card about-bento__summary" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h2 className="about-bento__title">
                I'm a <span className="gradient-text">Full Stack Software Developer</span> who codes with passion <span style={{ color: 'var(--accent)' }}>&#9829;</span>
              </h2>
              <p>I specialize in building end-to-end web applications using React.js, Node.js, and Python (Flask). From crafting responsive user interfaces to developing secure backend systems and RESTful APIs, I focus on delivering reliable, production-ready solutions that meet real business needs.</p>
            </motion.div>

            {/* Info card — spans 2 rows */}
            <motion.div className="bento-item bento-row-2 gradient-border about-bento__info" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="about-bento__info-item">
                <HiAcademicCap size={20} />
                <div>
                  <strong>Education</strong>
                  <span>B.Tech in Information Technology</span>
                </div>
              </div>
              <div className="about-bento__info-item">
                <HiHeart size={20} />
                <div>
                  <strong>Interests</strong>
                  <span>GenAI, Full Stack, DSA</span>
                </div>
              </div>
              <div className="about-bento__info-item">
                <HiCode size={20} />
                <div>
                  <strong>Languages</strong>
                  <span>JavaScript, Python</span>
                </div>
              </div>
            </motion.div>

            {/* 4 Strength cards */}
            {strengths.map((s, i) => (
              <motion.div key={s.title} className="bento-item glass-card about-bento__strength" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}>
                <div className="about-bento__strength-icon">{s.icon}</div>
                <h3>{s.title} &#10024;</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}

            {/* Stats banner — spans full width */}
            <motion.div className="bento-item bento-span-4 glass-card about-bento__stats-row" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
              {stats.map(s => (
                <div key={s.label} className="about-bento__stat">
                  <span className="about-bento__stat-num">{s.num}</span>
                  <span className="about-bento__stat-label">{s.label}</span>
                </div>
              ))}
            </motion.div>

            {/* 4 Approach step cards */}
            {approach.map((a, i) => (
              <motion.div key={a.step} className="bento-item glass-card about-bento__step" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}>
                <span className="about-bento__step-num">{a.step}</span>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/experience" className="btn btn-primary">
              <HiHeart size={14} /> View My Experience <HiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
