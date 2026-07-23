import Reveal from './Reveal.jsx';

export default function CTAFinal() {
  return (
    <Reveal as="div" id="contacto" className="cta-final">
      <img src="/assets/foto-torre.png" alt="Oficina moderna" />
      <div className="cta-final-overlay" />
      <div className="cta-final-content">
        <h2 className="light">Tu inmobiliaria puede hacer mucho más con el mismo equipo.</h2>
        <p className="lead lead-dark">IA, CRM, automatización, gestión de propiedades y colaboración, en una única plataforma para vender más y crecer sin aumentar la complejidad.</p>
        <button className="btn btn-primary btn-lg">Solicitar una Demo</button>
      </div>
    </Reveal>
  );
}
