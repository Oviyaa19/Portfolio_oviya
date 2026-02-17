import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiMail, HiHeart } from 'react-icons/hi';
import './Footer.css';

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
  { name: 'Contact', path: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-bracket">&lt;</span>
              Portfolio
              <span className="footer__logo-bracket"> /&gt;</span>
            </Link>
            <p className="footer__tagline">
              Building digital experiences with passion and precision.
            </p>
          </div>

          <nav className="footer__nav">
            {links.map((link) => (
              <Link key={link.name} to={link.path} className="footer__nav-link">
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="footer__socials">
            <a href="https://github.com/oviya" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="GitHub"><FaGithub size={18} /></a>
            <a href="https://linkedin.com/in/oviya" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="LinkedIn"><FaLinkedinIn size={18} /></a>
            <a href="mailto:oviya.dev@gmail.com" className="footer__social" aria-label="Email"><HiMail size={18} /></a>
          </div>
        </div>

        <div className="footer__bottom">
          Made with <HiHeart size={14} style={{ color: 'var(--accent)', verticalAlign: 'middle', margin: '0 4px' }} /> by Oviya &copy; {year}
        </div>
      </div>
    </footer>
  );
}
