const STATS = [
  { num: '15+', label: 'Proyectos activos en el marketplace' },
  { num: '+500', label: 'Inversores en la plataforma' },
  { num: 'USD 1.000', label: 'Ticket mínimo de acceso' },
  { num: '100%', label: 'Trazabilidad de cada inversión' },
];

export default function About3() {
  return (
    <section id="por-que-malbec" className="section theme-light about3">
      <div className="about3-copy">
        <h2>Sobre Malbec</h2>
        <p className="body-text">
          Malbec Capital es un marketplace de inversión que conecta ahorristas con proyectos productivos
          reales. Desde 2024 evaluamos oportunidades en real estate, franquicias y agroindustria, cuidando
          la estructura legal y la trazabilidad de cada peso invertido, del análisis a la colocación.
        </p>
      </div>
      <div className="about3-stats">
        {STATS.map((s) => (
          <div className="about3-stat" key={s.label}>
            <div className="about3-stat-num">{s.num}</div>
            <div className="about3-stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
