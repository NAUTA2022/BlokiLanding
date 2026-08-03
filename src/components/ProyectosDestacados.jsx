import { useRef } from 'react';
import { LuChevronLeft, LuChevronRight, LuMapPin, LuTrendingUp } from 'react-icons/lu';
import { proyectosDestacados } from '../data.js';

export default function ProyectosDestacados() {
  const trackRef = useRef(null);

  function scroll(dir) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  }

  return (
    <section id="proyectos" className="section wide">
      <div className="proyectos-head">
        <div className="center-col">
          <h2>Proyectos destacados</h2>
          <p className="lead centered-p" style={{ marginBottom: 0 }}>Seleccionados por el equipo según demanda y liquidez.</p>
        </div>
        <div className="proyectos-nav">
          <button className="proyectos-arrow" aria-label="Anterior" onClick={() => scroll(-1)}><LuChevronLeft size={18} /></button>
          <button className="proyectos-arrow" aria-label="Siguiente" onClick={() => scroll(1)}><LuChevronRight size={18} /></button>
        </div>
      </div>

      <div className="proyectos-track" ref={trackRef}>
        {proyectosDestacados.map((p, i) => (
          <div className="proyecto-card" key={i}>
            <div className="proyecto-img">
              <img src={p.img} alt={p.title} loading="lazy" />
              <span className="proyecto-tag">{p.rubro}</span>
            </div>
            <div className="proyecto-body">
              <h3>{p.title}</h3>
              <div className="proyecto-stats">
                <span><LuMapPin size={14} /> {p.location}</span>
                <span><LuTrendingUp size={14} /> {p.plazo}</span>
                <span>Desde <strong>{p.ticket}</strong></span>
              </div>
              <button className="btn btn-secondary proyecto-cta">Ver proyecto</button>
            </div>
          </div>
        ))}
      </div>
      <p className="fine-print" style={{ marginTop: 24 }}>Retornos proyectados por proyecto, no garantizados. Sujeto a evaluación y disponibilidad.</p>
    </section>
  );
}
