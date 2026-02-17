import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker, HiClock, HiClipboardCopy, HiCheck, HiHeart, HiArrowRight } from 'react-icons/hi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import FloatingDecorations from '../components/FloatingDecorations';
import './Contact.css';

const WEB3FORMS_KEY = '596be042-490d-4323-86a5-200e16eb7c2e';

const contactInfo = [
  { icon: <HiMail size={22} />, label: 'Email', value: '19oviya@gmail.com', href: 'mailto:19oviya@gmail.com', copyable: true },
  // { icon: <HiPhone size={22} />, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210', copyable: true },
  { icon: <HiLocationMarker size={22} />, label: 'Location', value: 'India', href: null, copyable: false },
  { icon: <HiClock size={22} />, label: 'Availability', value: 'Open to opportunities', href: null, copyable: false },
];

const socials = [
  { icon: <FaLinkedinIn size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/sakthi-oviya', href: 'https://www.linkedin.com/in/sakthi-oviya-65707b265', color: '#0A66C2', bgLight: 'rgba(10, 102, 194, 0.08)' },
  { icon: <FaGithub size={20} />, label: 'GitHub', value: 'github.com/Oviyaa19', href: 'https://github.com/Oviyaa19', color: '#24292e', bgLight: 'rgba(36, 41, 46, 0.08)' },
];

export default function Contact() {
  const [copied, setCopied] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleCopy = (value, label) => {
    navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const data = await res.json();
      console.log('Web3Forms response:', data);

      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        console.error('Web3Forms error:', data.message);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div className="page">
      <PageHeader
        label="Contact"
        title="Let's Work Together"
        subtitle="Have a project in mind or want to discuss an opportunity? I'd love to hear from you."
      />

      <section className="section section--white">
        <div className="container">
          <FloatingDecorations />

          <div className="contact-split">
            {/* Left Panel */}
            <div className="contact-split__left">
              {/* Watercolor visual */}
              <motion.div
                className="contact-visual watercolor-bg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="contact-visual__content">
                  <span className="contact-visual__heart">&#9829;</span>
                  <h3>Let's create something beautiful</h3>
                </div>
              </motion.div>

              {/* Info Grid */}
              <div className="contact-info-grid">
                {contactInfo.map((c, i) => (
                  <motion.div
                    key={c.label}
                    className="pin-card contact-info-pin"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  >
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="contact-info-pin__inner">
                        <div className="contact-info-pin__icon">{c.icon}</div>
                        <span className="contact-info-pin__label">{c.label}</span>
                        <span className="contact-info-pin__value">{c.value}</span>
                      </a>
                    ) : (
                      <div className="contact-info-pin__inner">
                        <div className="contact-info-pin__icon">{c.icon}</div>
                        <span className="contact-info-pin__label">{c.label}</span>
                        <span className="contact-info-pin__value">{c.value}</span>
                      </div>
                    )}
                    {c.copyable && (
                      <button
                        className="contact-info-pin__copy"
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleCopy(c.value, c.label); }}
                        aria-label={`Copy ${c.label}`}
                      >
                        {copied === c.label ? <HiCheck size={14} /> : <HiClipboardCopy size={14} />}
                        <span>{copied === c.label ? 'Copied!' : 'Copy'}</span>
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="contact-socials-row">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-chip"
                    style={{ '--platform-color': s.color, '--platform-bg': s.bgLight }}
                  >
                    <span className="contact-social-chip__icon">{s.icon}</span>
                    <span className="contact-social-chip__label">{s.label}</span>
                    <HiArrowRight size={14} className="contact-social-chip__arrow" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Panel — Sticky Form */}
            <motion.div
              className="contact-split__right"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="pin-card contact-form-pin">
                <h3 className="contact-form-pin__title">Send me a message &#128150;</h3>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form__row">
                    <div className="contact-form__group contact-form__group--float">
                      <input id="name" name="name" type="text" required placeholder=" " value={formData.name} onChange={handleChange} />
                      <label htmlFor="name">Full Name</label>
                      <span className="contact-form__focus-line" />
                    </div>
                    <div className="contact-form__group contact-form__group--float">
                      <input id="email" name="email" type="email" required placeholder=" " value={formData.email} onChange={handleChange} />
                      <label htmlFor="email">Email Address</label>
                      <span className="contact-form__focus-line" />
                    </div>
                  </div>
                  <div className="contact-form__group contact-form__group--float">
                    <input id="subject" name="subject" type="text" required placeholder=" " value={formData.subject} onChange={handleChange} />
                    <label htmlFor="subject">Subject</label>
                    <span className="contact-form__focus-line" />
                  </div>
                  <div className="contact-form__group contact-form__group--float">
                    <textarea id="message" name="message" rows="5" required placeholder=" " value={formData.message} onChange={handleChange} />
                    <label htmlFor="message">Message</label>
                    <span className="contact-form__focus-line" />
                  </div>

                  <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                    {status === 'sending' ? (
                      <>Sending...</>
                    ) : status === 'success' ? (
                      <><HiCheck size={16} /> Message Sent!</>
                    ) : (
                      <><HiHeart size={14} /> Send Message <HiArrowRight size={16} /></>
                    )}
                  </button>

                  {status === 'success' && (
                    <p className="contact-form__status contact-form__status--success">
                      Your message has been sent successfully!
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="contact-form__status contact-form__status--error">
                      Something went wrong. Please try again or email directly.
                    </p>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
