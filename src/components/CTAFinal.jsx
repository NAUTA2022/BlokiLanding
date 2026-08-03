import Reveal from './Reveal.jsx';

export default function CTAFinal() {
  return (
    <Reveal as="div" id="contacto" className="cta-final">
      <img src="/assets/foto-torre.png" alt="Proyectos productivos" />
      <div className="cta-final-overlay" />
      <div className="cta-final-content">
        <h2 className="light">Protegé tu capital. Invertí en lo real.</h2>
        <p className="lead lead-dark">Mientras la inflación erosiona tu dinero, tus ahorros pueden crecer en proyectos productivos reales, evaluados por expertos, respaldados legalmente, sin que tengas que gestionar nada.</p>
        <button className="btn btn-primary btn-lg">Empezar ahora</button>
      </div>
    </Reveal>
  );
}
