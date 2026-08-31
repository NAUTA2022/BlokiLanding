export default function Confianza() {
  const aspects = [
    { title: 'Activos segregados', desc: 'Cada proyecto separa sus activos de forma independiente, minimizando riesgos cruzados entre inversiones.' },
    { title: 'Estructura legal clara', desc: 'Cada proyecto cuenta con marco contractual definido y verificable antes de recibir inversión.' },
    { title: 'Trazabilidad completa', desc: 'Seguí en tiempo real dónde está tu dinero, qué hace y cuándo retorna. Transparencia total.' },
    { title: 'Fees claros', desc: 'No hay sorpresas. Sabés de antemano qué cobra Malbec por originación, gestión y colocación.' },
  ];

  return (
    <section id="confianza" className="section section-tinted theme-light">
      <div className="center-col">
        <h2>Respaldo Legal y Confianza</h2>
        <p className="lead centered-p">Inversión real significa marcos reales.</p>
      </div>

      <div className="trust-grid">
        {aspects.map((aspect, i) => (
          <div key={i} className="trust-card hover-glass">
            <div className="trust-check">✓</div>
            <h3>{aspect.title}</h3>
            <p className="body-text">{aspect.desc}</p>
          </div>
        ))}
      </div>

      <div className="trust-highlight">
        <h3>No es trading. Es inversión en activos reales.</h3>
        <p className="body-text">
          No ofrecemos retorno garantizado ni promesas especulativas. Ofrecemos acceso curado a proyectos productivos reales con cronogramas definidos y estructura legal que los respalda.
        </p>
      </div>
    </section>
  );
}
