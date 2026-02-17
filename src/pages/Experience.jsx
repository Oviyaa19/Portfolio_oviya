import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiBriefcase, HiCalendar, HiLocationMarker, HiArrowRight, HiChevronDown, HiHeart } from 'react-icons/hi';
import PageHeader from '../components/PageHeader';
import FloatingDecorations from '../components/FloatingDecorations';
import './Experience.css';

const experiences = [
  {
    company: 'ARA Discoveries Pvt Ltd',
    role: 'Full Stack Developer',
    duration: 'May 2025 – Present',
    location: 'Thanjavur, India',
    type: 'Full-time',
    skills: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'HTML',
      'CSS',
      'JavaScript'
    ],
    metrics: [
      { num: '20+', label: 'Websites Built' },
      { num: '1', label: 'CRM System Project' },
      { num: 'High', label: 'Uptime' },
    ],
    contributions: [
      'Developed and maintained 20+ responsive websites using React.js, HTML, CSS, and JavaScript for business and client needs.',
      'Designed and built a CRM application for internal operations, including lead and client management.',
      'Developed secure and scalable RESTful APIs using Node.js, Express.js, and Python (Flask).',
      'Improved frontend–backend integration to enhance application performance and reliability.',
      'Deployed and hosted applications on Hostinger, ensuring stable production environments.',
    ],
  },
  {
    company: 'Smart iLab Works',
    role: 'Software Developer',
    duration: 'Jan 2024 – May 2025',
    location: 'Remote (Singapore)',
    type: 'Full-time',
    skills: [
      'React.js',
      'Node.js',
      'MongoDB',
      'Python',
      'Flask',
      'AWS',
      'WordPress',
      'WooCommerce'
    ],
    metrics: [
      { num: '10+', label: 'Projects' },
      { num: '25%', label: 'Performance Gain' },
      { num: 'Multiple', label: 'Clients' },
    ],
    contributions: [
      'Developed full-stack web applications using MERN stack and Python (Flask) for real-world business use cases.',
      'Built e-commerce platforms with authentication, dashboards, and payment integrations.',
      'Implemented secure authentication and authorization mechanisms.',
      'Deployed applications on AWS and configured domain mapping using GoDaddy.',
      'Built and customized WordPress and WooCommerce websites based on client requirements.',
    ],
  },
];

const achievements = [
  { num: '2+', text: 'Years of professional full stack experience' },
  { num: '20+', text: 'Websites developed and deployed' },
  { num: '1', text: 'End-to-end CRM system built' },
  { num: '10+', text: 'Real-world projects delivered' },
  { num: '25%', text: 'Performance improvement through backend and DB optimization' },
  { num: 'Remote', text: 'International client collaboration experience' },
];


function AnimatedCounter({ target, inView }) {
  const [count, setCount] = useState(0);
  const numericPart = target.replace(/[^0-9.]/g, '');
  const numericTarget = parseFloat(numericPart);
  const suffix = target.replace(numericPart, '');

  useEffect(() => {
    if (!inView || isNaN(numericTarget)) return;
    const duration = 1500;
    const startTime = performance.now();
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * numericTarget));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(numericTarget);
    };
    requestAnimationFrame(tick);
  }, [inView, numericTarget]);

  if (isNaN(numericTarget)) return <>{target}</>;
  return <>{count}{suffix}</>;
}

export default function Experience() {
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (idx) => setExpanded(prev => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="page">
      <PageHeader
        label="Experience"
        title="Work Experience"
        subtitle="My professional journey building impactful software products."
      />

      <section className="section section--white" ref={ref1}>
        <div className="container">
          <FloatingDecorations />
          <div className="section-header">
            <span className="section-label">&#9829; Journey</span>
            <h2 className="section-title">Professional Timeline</h2>
          </div>

          {/* Story Cards */}
          <div className="exp-stories">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                className="pin-card exp-story"
                initial={{ opacity: 0, y: 30 }}
                animate={inView1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
              >
                <div className="exp-story__accent" />
                <div className="exp-story__grid">
                  <div className="exp-story__info">
                    <span className="pill-tag pill-tag--lavender">{exp.type}</span>
                    <h2 className="exp-story__role">{exp.role}</h2>
                    <div className="exp-story__company"><HiBriefcase size={16} /> {exp.company}</div>
                    <div className="exp-story__meta">
                      <span><HiCalendar size={14} /> {exp.duration}</span>
                      <span><HiLocationMarker size={14} /> {exp.location}</span>
                    </div>

                    <div className="exp-story__metrics">
                      {exp.metrics.map((m, mi) => (
                        <div key={mi} className="exp-story__metric">
                          <span className="exp-story__metric-num">{m.num}</span>
                          <span className="exp-story__metric-label">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="exp-story__details">
                    <ul className="exp-story__list">
                      {exp.contributions.slice(0, expanded[idx] ? undefined : 3).map((c, i) => (
                        <motion.li key={i}
                          initial={{ opacity: 0, x: -16 }}
                          animate={inView1 ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.3, delay: 0.4 + i * 0.08 }}>
                          {c}
                        </motion.li>
                      ))}
                    </ul>
                    {exp.contributions.length > 3 && (
                      <button className="exp-story__expand" onClick={() => toggleExpand(idx)}>
                        {expanded[idx] ? 'Show less' : `Show ${exp.contributions.length - 3} more`}
                        <motion.span animate={{ rotate: expanded[idx] ? 180 : 0 }} transition={{ duration: 0.25 }}>
                          <HiChevronDown size={16} />
                        </motion.span>
                      </button>
                    )}

                    <div className="exp-story__skills">
                      {exp.skills.map(s => <span key={s} className="pill-tag">{s}</span>)}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievements — masonry pin-board */}
          <div className="section-header" style={{ marginTop: 64 }}>
            <span className="section-label">&#9829; Impact</span>
            <h2 className="section-title">Key achievements &#10024;</h2>
          </div>

          <div className="masonry exp-achievements-masonry">
            {achievements.map((a, i) => (
              <motion.div key={i} className={`pin-card exp-pin ${i === 0 ? 'exp-pin--featured' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={inView1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}>
                <div className="exp-pin__counter">
                  <AnimatedCounter target={a.num} inView={inView1} />
                </div>
                <span className="exp-pin__text">{a.text}</span>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/certifications" className="btn btn-primary">
              <HiHeart size={14} /> View Certifications <HiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
