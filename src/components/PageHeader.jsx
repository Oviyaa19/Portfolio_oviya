import { motion } from 'framer-motion';
import { HiHeart } from 'react-icons/hi';
import './PageHeader.css';

export default function PageHeader({ label, title, subtitle }) {
  return (
    <div className="page-header section--gray">
      <div className="container">
        <div className="page-header__orb" />
        <span className="floating-heart" style={{ left: '8%', top: '20%' }}>&#9829;</span>
        <span className="floating-heart" style={{ right: '12%', top: '35%' }}>&#9829;</span>
        <span className="floating-star" style={{ left: '85%', top: '15%' }}>&#10022;</span>

        <motion.div
          className="page-header__content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="page-header__label">
            <HiHeart size={12} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            {label}
            <HiHeart size={12} style={{ verticalAlign: 'middle', marginLeft: 6 }} />
          </span>
          <h1 className="page-header__title">{title}</h1>
          <p className="page-header__subtitle">{subtitle}</p>
        </motion.div>
      </div>
    </div>
  );
}
