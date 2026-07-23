import { useRef } from 'react';
import DotField from './DotField.jsx';

export default function Hero() {
  const heroRef = useRef(null);
  const glowRef = useRef(null);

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

  return (
    <div ref={heroRef} className="hero" data-hero-grid onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
      <DotField variant="light" />
      <div ref={glowRef} className="hero-glow" />

      <div className="hero-mobile-photo">
        <img src="/assets/hero-mobile-buildings.jpg" alt="" />
      </div>

      <div className="hero-copy">
        <div className="pill">
          <span className="dot dot-pulse" />
          Inteligencia Artificial · CRM · Automatización · Gestión Inmobiliaria
        </div>
        <h1>El Sistema Operativo Inteligente para Inmobiliarias.</h1>
        <p className="lead">Centralizá toda la operación de tu inmobiliaria en una sola plataforma: propiedades, clientes, conversaciones e Inteligencia Artificial, todo conectado para vender más y trabajar mejor.</p>
        <div className="hero-ctas">
          <button className="btn btn-primary btn-lg">Solicitar una Demo</button>
          <button className="btn btn-secondary btn-lg">Ver la Plataforma</button>
        </div>
        <p className="fine-print">Sin instalación · Implementación rápida · Soporte especializado</p>
      </div>

      <div className="hero-visual">
        <div className="hero-shot">
          <img src="/assets/bloki-dashboard-real.png" alt="Plataforma Bloki" />
        </div>

        <div className="float-card float-card-a" data-hero-float>
          <div className="float-title">Nueva consulta</div>
          <div className="float-sub">María González · Apto. Palermo</div>
          <div className="float-accent">IA respondió automáticamente</div>
        </div>

        <div className="float-card float-card-b" data-hero-float>
          <div className="float-sub">Agenda · 14:00</div>
          <div className="float-accent">Visita confirmada</div>
        </div>

        <div className="float-card float-card-c" data-hero-float>
          <div className="float-title">Nuevo contrato generado</div>
          <div className="float-sub">PDF listo para firma</div>
        </div>
      </div>
    </div>
  );
}
