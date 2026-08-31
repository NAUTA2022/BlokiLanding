import { useRef, useState } from 'react';
import { LuChevronLeft, LuChevronRight, LuMapPin, LuTrendingUp } from 'react-icons/lu';
import { proyectosDestacados } from '../data.js';
import useAutoScroll from '../hooks/useAutoScroll.js';

export default function ProyectosDestacados() {
  const trackRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);

  useAutoScroll(trackRef, drag, { speed: 0.6 });

  function scroll(dir) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  }

  function onPointerDown(e) {
    if (!trackRef.current) return;
    drag.current = {
      active: true,
      startX: e.clientX,
      startScroll: trackRef.current.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
    trackRef.current.setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e) {
    if (!drag.current.active || !trackRef.current) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    trackRef.current.scrollLeft = drag.current.startScroll - dx;
  }

  function endDrag() {
    drag.current.active = false;
    setIsDragging(false);
  }

  function onCardClick(e) {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  return (
    <section id="proyectos" className="section wide theme-light">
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

      <div
        className={`proyectos-track ${isDragging ? 'is-dragging' : ''}`}
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onCardClick}
      >
        {proyectosDestacados.map((p, i) => (
          <div className="proyecto-card liquid-glass" key={i}>
            <div className="proyecto-img">
              <img src={p.img} alt={p.title} loading="lazy" draggable="false" />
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
