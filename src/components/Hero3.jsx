import { motion } from 'framer-motion';

export default function Hero3() {
  function goTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="hero3-section theme-light">
      <div className="hero3">
        <motion.div
          className="hero3-image-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <img className="hero3-bg" src="/assets/proyecto-realestate.jpg" alt="" />
          <div className="hero3-scrim" aria-hidden="true" />
          <div className="hero3-content">
            <h1>Capital para<br />proyectos reales</h1>
            <p>Real estate, franquicias y agroindustria evaluados por expertos. Invertí desde USD 1.000.</p>
            <button className="btn hero3-cta" onClick={() => goTo('proyectos')}>Empezar ahora</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
