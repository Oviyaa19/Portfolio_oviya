import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiBadgeCheck, HiAcademicCap, HiExternalLink, HiCheckCircle, HiHeart, HiArrowRight, HiCalendar, HiBriefcase } from 'react-icons/hi';
import PageHeader from '../components/PageHeader';
import FloatingDecorations from '../components/FloatingDecorations';
import './Certifications.css';

const professional = [
  {
    title: 'IBM Full Stack Software Developer Professional Certificate',
    issuer: 'IBM (Coursera)',
    date: '2023',
    color: '#3B82F6',
  },
  {
    title: 'Data Structures & Algorithms Professional Course',
    issuer: 'Curious Freaks',
    date: '4 Months',
    color: '#8B5CF6',
  },
  {
    title: 'Web Development Bootcamp',
    issuer: 'Shape AI',
    date: '2022',
    color: '#EC4899',
  },
];

const internships = [
  {
    title: 'Internship (HTML, CSS, JavaScript, Python)',
    company: 'Jiametric Technologies',
    duration: 'Jun 2023 – Dec 2023',
    description:
      'Completed an internship covering HTML, CSS, JavaScript, and Python, gaining practical development skills and real-world project experience.',
  },
  {
    title: 'Full Stack Developer Intern',
    company: 'CodeBind Technologies',
    duration: '2022',
    description:
      'Worked on web development projects and gained hands-on experience with frontend technologies and real-world development workflows.',
  },
  {
    title: 'Web Development Inplant Training',
    company: 'CodeBind Technologies',
    duration: '2022',
    description:
      'Learned production-level web development practices, project execution standards, and best coding practices.',
  },
];

const validated = [
  'Full Stack Web Development',
  'Frontend Development (React)',
  'Backend Development (Node.js & Flask)',
  'REST API Development',
  'Data Structures & Algorithms',
];

const highlights = [
  { num: '3', label: 'Certifications' },
  { num: '3', label: 'Internships' },
  { num: '5', label: 'Skills Validated' },
];

export default function Certifications() {
  const [hoveredCert, setHoveredCert] = useState(null);

  return (
    <div className="page">
      <PageHeader
        label="Certifications"
        title="Credentials & Certifications"
        subtitle="Professional certifications and internship experiences that validate my expertise."
      />

      <section className="section section--white">
        <div className="container">
          <FloatingDecorations />

          {/* Highlight counters */}
          <motion.div
            className="cert-highlights"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {highlights.map((h) => (
              <div key={h.label} className="cert-highlight">
                <span className="cert-highlight__num">{h.num}</span>
                <span className="cert-highlight__label">{h.label}</span>
              </div>
            ))}
          </motion.div>

          {/* === CERTIFICATIONS — Folio Stack === */}
          <div className="cert-section">
            <div className="cert-section__header">
              <span className="section-label">&#9829; Professional</span>
              <h2 className="section-title">Certifications</h2>
            </div>

            <div className="cert-folio">
              {professional.map((c, i) => (
                <motion.div
                  key={c.title}
                  className={`cert-folio__card ${hoveredCert === i ? 'cert-folio__card--active' : ''}`}
                  style={{ '--cert-color': c.color }}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  onMouseEnter={() => setHoveredCert(i)}
                  onMouseLeave={() => setHoveredCert(null)}
                >
                  <div className="cert-folio__ribbon" />
                  <span className="cert-folio__num">0{i + 1}</span>
                  <div className="cert-folio__seal">
                    <HiBadgeCheck size={26} />
                  </div>
                  <div className="cert-folio__body">
                    <h3 className="cert-folio__title">{c.title}</h3>
                    <div className="cert-folio__meta">
                      <span className="cert-folio__issuer">{c.issuer}</span>
                      <span className="cert-folio__date">
                        <HiCalendar size={13} /> {c.date}
                      </span>
                    </div>
                  </div>
                  {/* <div className="cert-folio__arrow">
                    <HiExternalLink size={16} />
                  </div> */}
                </motion.div>
              ))}
            </div>
          </div>

          {/* === INTERNSHIPS — Journey Cards === */}
          <div className="cert-section">
            <div className="cert-section__header">
              <span className="section-label">&#10024; Experience</span>
              <h2 className="section-title">Internships</h2>
            </div>

            <div className="cert-journey">
              <div className="cert-journey__line" />
              {internships.map((intern, i) => (
                <motion.div
                  key={intern.title}
                  className="cert-journey__card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                >
                  <div className="cert-journey__dot">
                    <HiAcademicCap size={18} />
                  </div>
                  <div className="cert-journey__content">
                    <div className="cert-journey__top">
                      <h3 className="cert-journey__title">{intern.title}</h3>
                      <span className="cert-journey__duration">
                        <HiCalendar size={13} /> {intern.duration}
                      </span>
                    </div>
                    <span className="cert-journey__company">
                      <HiBriefcase size={14} /> {intern.company}
                    </span>
                    <p className="cert-journey__desc">{intern.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* === VALIDATED SKILLS — Badge Tokens === */}
          <div className="cert-section">
            <div className="cert-section__header">
              <span className="section-label">&#9829; Verified</span>
              <h2 className="section-title">Skills Validated</h2>
            </div>

            <motion.div
              className="cert-badges"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {validated.map((v, i) => (
                <motion.div
                  key={v}
                  className="cert-badge"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                >
                  <span className="cert-badge__check">
                    <HiCheckCircle size={20} />
                  </span>
                  <span className="cert-badge__text">{v}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/contact" className="btn btn-primary">
              <HiHeart size={14} /> Contact Me <HiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
