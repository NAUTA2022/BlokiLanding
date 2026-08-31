import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuArrowRight, LuArrowUpRight, LuShieldCheck, LuCheck } from 'react-icons/lu';

const AVATAR_SEEDS = [1, 5, 8];

const SLIDES = [
  { img: '/assets/proyecto-realestate.jpg', tag: 'Real Estate', title: 'Torre Corporativa Palermo', plazo: '24 meses' },
  { img: '/assets/proyecto-agro.jpg', tag: 'Agroindustria', title: 'Cultivo de Arándanos', plazo: '18 meses' },
  { img: '/assets/proyecto-franquicia.jpg', tag: 'Franquicias', title: 'Red de Clubes de Pádel', plazo: '30 meses' },
];

export default function Hero() {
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
    <div className="hero-section theme-light">
      <div className="hero">
        <div className="hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="pill"><LuShieldCheck size={13} /> Marketplace de inversión en activos reales</span>
            <h1>Tu capital, en <span className="accent">activos reales</span>.</h1>
            <p className="lead">
              Real estate, franquicias y agroindustria curados por expertos. Trazabilidad completa,
              respaldo legal y acceso desde <strong>USD 1.000</strong>.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-primary btn-lg" onClick={() => goTo('proyectos')}>
                Conocé los proyectos <LuArrowRight size={16} />
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => goTo('como-funciona')}>
                Cómo funciona
              </button>
            </div>
            <ul className="hero-checks">
              <li><span className="hero-check-icon"><LuCheck size={11} strokeWidth={3} /></span>Estructura legal por proyecto</li>
              <li><span className="hero-check-icon"><LuCheck size={11} strokeWidth={3} /></span>Trazabilidad en tiempo real</li>
              <li><span className="hero-check-icon"><LuCheck size={11} strokeWidth={3} /></span>Sin gestión de tu parte</li>
            </ul>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          >
            <div className="hero-visual-frame">
              <AnimatePresence mode="sync">
                <motion.img
                  key={slide.img}
                  className="hero-slide-img"
                  src={slide.img}
                  alt={slide.title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: 'easeInOut' }}
                />
              </AnimatePresence>
              <div className="hero-slide-scrim" aria-hidden="true" />
              <span className="hero-slide-tag">{slide.tag}</span>
              <div className="hero-slide-dots">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.img + i}
                    className={`hero-slide-dot ${i === active ? 'is-active' : ''}`}
                    aria-label={`Ver ${s.tag}`}
                    onClick={() => setActive(i)}
                  />
                ))}
              </div>
            </div>

            <div className="hero-badge">
              <div className="hero-badge-avatars">
                {AVATAR_SEEDS.map((seed) => (
                  <img key={seed} className="hero-badge-avatar" src={`/assets/avatars/avatar-${seed}.png`} alt="" />
                ))}
              </div>
              <div>
                <div className="hero-badge-num">+500</div>
                <div className="hero-badge-label">inversores activos</div>
              </div>
            </div>

            <div className="hero-project-card liquid-glass">
              <div className="hero-project-img">
                <img src={slide.img} alt={slide.title} />
              </div>
              <div className="hero-project-body">
                <span className="hero-project-tag">{slide.tag}</span>
                <h4>{slide.title}</h4>
                <div className="hero-project-stat">Desde <strong>USD 1.000</strong> · {slide.plazo}</div>
              </div>
              <button className="hero-project-arrow" aria-label="Ver proyecto" onClick={() => goTo('proyectos')}>
                <LuArrowUpRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
