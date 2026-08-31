import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuSearch, LuArrowUpRight, LuLayers } from 'react-icons/lu';

const AVATAR_SEEDS = [1, 5, 8];

const SLIDES = [
  { img: '/assets/proyecto-realestate.jpg', tag: 'Real Estate' },
  { img: '/assets/proyecto-agro.jpg', tag: 'Agroindustria' },
  { img: '/assets/proyecto-franquicia.jpg', tag: 'Franquicias' },
];

const TRUST_ITEMS = ['Curaduría experta', 'Estructura legal por proyecto', 'Multi-rubro', 'Trazable 100%'];

export default function Hero2() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), 4200);
    return () => clearInterval(id);
  }, []);

  function goTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  const slide = SLIDES[active];

  return (
    <div className="hero2-section theme-light">
      <div className="hero2-card">
        <div className="hero2-media">
          <AnimatePresence mode="sync">
            <motion.img
              key={slide.img}
              className="hero2-media-img"
              src={slide.img}
              alt={slide.tag}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
            />
          </AnimatePresence>
          <div className="hero2-media-scrim" aria-hidden="true" />

          <motion.div
            className="hero2-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <h1>Encontrá el proyecto perfecto para tu próximo capital.</h1>
            <p>Real estate, franquicias y agroindustria evaluados por expertos. Invertí desde USD 1.000, con trazabilidad completa.</p>
          </motion.div>

          <div className="hero2-search">
            <div className="hero2-search-field">
              <span className="hero2-search-label">Rubro</span>
              <span className="hero2-search-value">{slide.tag}</span>
            </div>
            <span className="hero2-search-divider" />
            <div className="hero2-search-field">
              <span className="hero2-search-label">Ticket</span>
              <span className="hero2-search-value">Desde USD 1.000</span>
            </div>
            <button className="hero2-search-btn" onClick={() => goTo('proyectos')}>
              <LuSearch size={15} /> Buscar proyectos
            </button>
          </div>

          <div className="hero2-review-pill">
            <div className="hero2-review-avatars">
              {AVATAR_SEEDS.map((seed) => (
                <img key={seed} src={`/assets/avatars/avatar-${seed}.png`} alt="" />
              ))}
            </div>
            <span><strong>+500</strong> inversores dejaron reseñas positivas</span>
          </div>

          <div className="hero2-stat-card">
            <div className="hero2-stat-icon"><LuLayers size={18} /></div>
            <div className="hero2-stat-body">
              <div className="hero2-stat-num">15+</div>
              <div className="hero2-stat-label">Proyectos activos en el marketplace</div>
            </div>
            <button className="hero2-stat-arrow" aria-label="Ver proyectos" onClick={() => goTo('proyectos')}>
              <LuArrowUpRight size={16} />
            </button>
          </div>
        </div>

        <div className="hero2-trust-bar">
          <span className="hero2-trust-label">Respaldado por</span>
          <div className="hero2-trust-items">
            {TRUST_ITEMS.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}
