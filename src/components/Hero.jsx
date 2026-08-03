import { useEffect, useRef, useState } from 'react';
import DotField from './DotField.jsx';

const HERO_SLIDES = [
  { img: '/assets/proyecto-franquicia.jpg', rubro: 'Franquicia', location: 'Buenos Aires', progress: '70% completado' },
  { img: '/assets/proyecto-realestate.jpg', rubro: 'Real estate', location: 'CABA', progress: '55% completado' },
  { img: '/assets/proyecto-agro.jpg', rubro: 'Agroindustria', location: 'Entre Ríos', progress: '40% completado' },
];

export default function Hero() {
  const heroRef = useRef(null);
  const glowRef = useRef(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  function onMouseMove(e) {
    if (!heroRef.current || !glowRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.transform = `translate(${x}px, ${y}px)`;
    heroRef.current.style.setProperty('--mx', `${x}px`);
    heroRef.current.style.setProperty('--my', `${y}px`);
  }

  function onMouseLeave() {
    if (!heroRef.current) return;
    heroRef.current.style.setProperty('--mx', '-9999px');
    heroRef.current.style.setProperty('--my', '-9999px');
  }

  const active = HERO_SLIDES[slide];

  return (
    <div ref={heroRef} className="hero" data-hero-grid onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
      <DotField variant="light" />
      <div ref={glowRef} className="hero-glow" />

      <div className="hero-copy">
        <div className="pill">
          <span className="dot dot-pulse" />
          Tokenización · Marketplace · Inversión Real
        </div>
        <h1>Capital inteligente para proyectos reales.</h1>
        <p className="lead">Invertí en proyectos productivos (real estate, franquicias, agroindustria) sin tener que ser experto. Evaluación de Malbec, respaldo legal, tickets accesibles y retornos reales.</p>
        <div className="hero-ctas">
          <button className="btn btn-primary btn-lg">Conocé los proyectos</button>
          <button className="btn btn-secondary btn-lg">Cómo funciona</button>
        </div>
        <p className="fine-print">Respaldo legal · Proyectos curados · Trazabilidad completa</p>
      </div>

      <div className="hero-visual">
        <div className="hero-shot">
          {HERO_SLIDES.map((s, i) => (
            <img
              key={s.img}
              src={s.img}
              alt={`Proyecto tokenizado por Malbec Capital · ${s.rubro}`}
              className={`hero-shot-slide ${i === slide ? 'is-active' : ''}`}
            />
          ))}
          <div className="hero-shot-overlay" />
          <div className="hero-shot-dots">
            {HERO_SLIDES.map((s, i) => (
              <span key={s.img} className={`hero-shot-dot ${i === slide ? 'is-active' : ''}`} />
            ))}
          </div>
        </div>

        <div className="float-card float-card-a" data-hero-float>
          <div className="float-title">Proyecto en ejecución</div>
          <div className="float-sub">{active.rubro} · {active.location}</div>
          <div className="float-accent">{active.progress}</div>
        </div>

        <div className="float-card float-card-b" data-hero-float>
          <div className="float-sub">Retorno confirmado · USD 1.250</div>
          <div className="float-accent">En 30 días</div>
        </div>

        <div className="float-card float-card-c" data-hero-float>
          <div className="float-title">Portafolio diversificado</div>
          <div className="float-sub">3 rubros, trazabilidad 100%</div>
        </div>
      </div>
    </div>
  );
}
