export default function RubrosDisponibles() {
  const rubros = [
    {
      title: 'Real Estate',
      desc: 'Desarrollos residenciales, comerciales y mixtos con plazos definidos y retornos proyectados.',
      icon: '🏢',
    },
    {
      title: 'Franquicias',
      desc: 'Acceso a redes de franquicia consolidadas con flujo de caja recurrente y modelos probados.',
      icon: '🏪',
    },
    {
      title: 'Agroindustria',
      desc: 'Proyectos agrícolas, ganaderos y de valor agregado con ciclos productivos claros.',
      icon: '🌾',
    },
    {
      title: 'Más rubros (próximamente)',
      desc: 'Energía renovable, logística, manufactura. Trabajamos en expandir el universo de inversión.',
      icon: '⚡',
    },
  ];

  return (
    <section id="rubros" className="section">
      <div className="center-col">
        <h2>Rubros disponibles</h2>
        <p className="lead centered-p">Diversificá tu inversión sin especializarte en nada.</p>
      </div>

      <div className="rubros-grid">
        {rubros.map((rubro, i) => (
          <div key={i} className="rubro-card">
            <div className="rubro-icon">{rubro.icon}</div>
            <h3>{rubro.title}</h3>
            <p className="body-text">{rubro.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
