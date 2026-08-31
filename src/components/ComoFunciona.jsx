export default function ComoFunciona() {
  const steps = [
    {
      num: '01',
      title: 'Elegís un proyecto',
      desc: 'Explorá proyectos curados de real estate, franquicias y agroindustria, todos evaluados por nuestro equipo experto.',
    },
    {
      num: '02',
      title: 'Revisás el respaldo legal',
      desc: 'Cada proyecto tiene estructura legal completa: contrato claro, términos transparentes y detalles de retornos.',
    },
    {
      num: '03',
      title: 'Invertís con tu ticket',
      desc: 'Accedé con tickets bajos (desde USD 1.000) sin necesidad de gestionar nada. Malbec maneja todo desde ahí.',
    },
    {
      num: '04',
      title: 'Recibís los retornos',
      desc: 'Seguí tu inversión en tiempo real con trazabilidad completa. Los retornos se distribuyen según el cronograma de cada proyecto.',
    },
  ];

  return (
    <section id="como-funciona" className="section theme-light">
      <div className="center-col">
        <h2>Cómo funciona</h2>
        <p className="lead centered-p">Un proceso simple, transparente y respaldado legalmente.</p>
      </div>

      <div className="flow-grid">
        {steps.map((step, i) => (
          <div key={i} className="flow-card hover-glass">
            <div className="flow-num">{step.num}</div>
            <h3>{step.title}</h3>
            <p className="body-text">{step.desc}</p>
            {i < steps.length - 1 && <div className="flow-arrow" />}
          </div>
        ))}
      </div>
    </section>
  );
}
