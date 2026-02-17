import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight, HiHeart, HiCode, HiOutlineCollection, HiOutlineLightningBolt } from 'react-icons/hi';
import {
  SiReact, SiHtml5, SiCss3, SiJavascript,
  SiTailwindcss, SiBootstrap, SiRedux, SiAntdesign,
  SiNodedotjs, SiExpress, SiPython, SiFlask,
  SiJsonwebtokens, SiSocketdotio,
  SiMongodb, SiMysql, SiMongoose,
  SiGit, SiGithub, SiPostman, SiPycharm, SiVite,
  SiAmazonwebservices, SiHostinger, SiGodaddy,
  SiWordpress, SiShopify, SiWoocommerce,
} from 'react-icons/si';
import PageHeader from '../components/PageHeader';
import FloatingDecorations from '../components/FloatingDecorations';
import './Skills.css';

const boards = [
  {
    title: 'Frontend',
    tag: 'Client Side',
    tagVariant: '',
    barColor: '#EC4899',
    skills: [
      { name: 'React.js', icon: <SiReact />, color: '#61DAFB' },
      { name: 'React Native', icon: <SiReact />, color: '#61DAFB' },
      { name: 'Redux', icon: <SiRedux />, color: '#764ABC' },
      { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
      { name: 'HTML5', icon: <SiHtml5 />, color: '#E34F26' },
      { name: 'CSS3', icon: <SiCss3 />, color: '#1572B6' },
      { name: 'Bootstrap', icon: <SiBootstrap />, color: '#7952B3' },
      { name: 'Ant Design', icon: <SiAntdesign />, color: '#0170FE' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
    ],
  },
  {
    title: 'Backend',
    tag: 'Server Side',
    tagVariant: 'pill-tag--lavender',
    barColor: '#A78BFA',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933' },
      { name: 'Express.js', icon: <SiExpress />, color: '#333333' },
      { name: 'Python', icon: <SiPython />, color: '#3776AB' },
      { name: 'Flask', icon: <SiFlask />, color: '#000000' },
      { name: 'REST APIs', icon: <SiPostman />, color: '#FF6C37' },
      { name: 'JWT Authentication', icon: <SiJsonwebtokens />, color: '#000000' },
      { name: 'Socket.IO', icon: <SiSocketdotio />, color: '#010101' },
    ],
  },
  {
    title: 'Databases',
    tag: 'Data Layer',
    tagVariant: '',
    barColor: '#F472B6',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
      { name: 'Mongoose', icon: <SiMongoose />, color: '#880000' },
      // { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
    ],
  },
  {
    title: 'Tools',
    tag: 'Development',
    tagVariant: 'pill-tag--lavender',
    barColor: '#C084FC',
    skills: [
      { name: 'Git', icon: <SiGit />, color: '#F05032' },
      { name: 'GitHub', icon: <SiGithub />, color: '#181717' },
      { name: 'Postman', icon: <SiPostman />, color: '#FF6C37' },
      { name: 'VS Code', icon: <HiCode />, color: '#007ACC' },
      { name: 'PyCharm', icon: <SiPycharm />, color: '#21D789' },
      { name: 'Vite', icon: <SiVite />, color: '#646CFF' },
    ],
  },
  {
    title: 'Deployment & Hosting',
    tag: 'Production',
    tagVariant: '',
    barColor: '#EC4899',
    skills: [
      { name: 'AWS', icon: <SiAmazonwebservices />, color: '#FF9900' },
      { name: 'Hostinger', icon: <SiHostinger />, color: '#673DE6' },
      { name: 'GoDaddy (Domain Mapping)', icon: <SiGodaddy />, color: '#1BDBDB' },
    ],
  },
  {
    title: 'CMS & E-Commerce',
    tag: 'Content',
    tagVariant: 'pill-tag--lavender',
    barColor: '#A78BFA',
    skills: [
      { name: 'WordPress', icon: <SiWordpress />, color: '#21759B' },
      { name: 'WooCommerce', icon: <SiWoocommerce />, color: '#96588A' },
      { name: 'Shopify', icon: <SiShopify />, color: '#7AB55C' },
    ],
  },
  {
    title: 'Problem Solving',
    tag: 'Core CS',
    tagVariant: '',
    barColor: '#34D399',
    skills: [
      { name: 'Data Structures', icon: <HiOutlineCollection />, color: '#10B981' },
      { name: 'Algorithms', icon: <HiOutlineLightningBolt />, color: '#F59E0B' },
    ],
  },
];


function SkillChip({ skill }) {
  return (
    <motion.div
      className="skills-chip"
      style={{ '--skill-color': skill.color }}
      whileHover={{ scale: 1.06, y: -2 }}
    >
      <span className="skills-chip__icon">{skill.icon}</span>
      <span>{skill.name}</span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <div className="page">
      <PageHeader
        label="Skills"
        title="My Tech Stack"
        subtitle="Technologies and tools I use to bring products to life."
      />

      <section className="section section--white">
        <div className="container">
          <FloatingDecorations variant="dense" />

          <div className="masonry skills-masonry">
            {boards.map((board, i) => (
              <motion.div
                key={board.title}
                className="pin-card skills-board"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="skills-board__bar" style={{ background: board.barColor }} />
                <div className="skills-board__body">
                  <div className="skills-board__header">
                    <h3>{board.title} &#9829;</h3>
                    <span className={`pill-tag ${board.tagVariant}`}>{board.tag}</span>
                  </div>
                  <div className="skills-chips">
                    {board.skills.map(s => <SkillChip key={s.name} skill={s} />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div className="pin-card skills-cta" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
            <p>Want to see these skills in action? &#128150;</p>
            <Link to="/projects" className="btn btn-primary">
              <HiHeart size={14} /> See My Projects <HiArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
