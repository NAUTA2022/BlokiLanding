import { motion } from 'framer-motion';
import { LuInstagram, LuLinkedin, LuArrowUp } from 'react-icons/lu';

const columns = [
  {
    heading: 'PLATAFORMA',
    links: [
      ['#como-funciona', 'Cómo funciona'],
      ['#rubros', 'Rubros'],
      ['#confianza', 'Seguridad'],
      ['#faq', 'FAQ'],
    ],
  },
  {
    heading: 'COMPAÑÍA',
    links: [
      ['#contacto', 'Contacto'],
      ['#', 'Privacidad'],
      ['#', 'Términos'],
    ],
  },
  {
    heading: 'INVERSIÓN',
    links: [
      ['mailto:hola@malbec.capital', 'hola@malbec.capital'],
      ['#', 'malbec.capital'],
    ],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Footer() {
  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="footer">
      <motion.div
        className="footer-orb footer-orb-a"
        animate={{ x: [0, 60, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="footer-orb footer-orb-b"
        animate={{ x: [0, -50, 30, 0], y: [0, 25, -15, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <div className="footer-watermark" aria-hidden="true">MALBEC</div>

      <motion.div
        className="footer-grid"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={item}>
          <motion.img
            className="footer-logo-img"
            src="/assets/brand/logo-dark-bg.png"
            alt="Malbec Capital"
            animate={{ filter: [
              'drop-shadow(0 0 18px rgba(217,185,129,.2))',
              'drop-shadow(0 0 30px rgba(217,185,129,.4))',
              'drop-shadow(0 0 18px rgba(217,185,129,.2))',
            ] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="footer-tagline">Capital inteligente para <span className="accent">proyectos reales</span>.</div>
          <a href="mailto:hola@malbec.capital" className="footer-email">hola@malbec.capital</a>
          <div className="footer-social">
            <motion.a
              className="social-icon" href="#" aria-label="Instagram"
              whileHover={{ scale: 1.12, rotate: -6 }} whileTap={{ scale: 0.94 }}
            >
              <LuInstagram size={17} />
            </motion.a>
            <motion.a
              className="social-icon" href="#" aria-label="LinkedIn"
              whileHover={{ scale: 1.12, rotate: 6 }} whileTap={{ scale: 0.94 }}
            >
              <LuLinkedin size={17} />
            </motion.a>
          </div>
        </motion.div>

        {columns.map((col) => (
          <motion.div key={col.heading} variants={item}>
            <div className="footer-heading">{col.heading}</div>
            <div className="footer-links">
              {col.links.map(([href, label]) => (
                <a key={label} href={href}>{label}</a>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="footer-bottom">
        <span>© 2026 Malbec Capital. Todos los derechos reservados.</span>
        <motion.button
          className="footer-top-btn"
          onClick={scrollTop}
          aria-label="Volver arriba"
          whileHover={{ y: -3, borderColor: 'var(--accent)' }}
          whileTap={{ scale: 0.95 }}
        >
          Volver arriba <LuArrowUp size={14} />
        </motion.button>
      </div>
    </footer>
  );
}
