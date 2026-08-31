import { LuBuilding2, LuStore, LuWheat, LuSparkles } from 'react-icons/lu';

export default function RubrosDisponibles() {
  const rubros = [
    {
      title: 'Real Estate',
      desc: 'Desarrollos residenciales, comerciales y mixtos con plazos definidos y retornos proyectados.',
      Icon: LuBuilding2,
      img: '/assets/proyecto-realestate.jpg',
    },
    {
      title: 'Franquicias',
      desc: 'Acceso a redes de franquicia consolidadas con flujo de caja recurrente y modelos probados.',
      Icon: LuStore,
      img: '/assets/proyecto-franquicia.jpg',
    },
    {
      title: 'Agroindustria',
      desc: 'Proyectos agrícolas, ganaderos y de valor agregado con ciclos productivos claros.',
      Icon: LuWheat,
      img: '/assets/proyecto-agro.jpg',
    },
    {
      title: 'Más rubros',
      desc: 'Energía renovable, logística, manufactura. Trabajamos en expandir el universo de inversión.',
      Icon: LuSparkles,
    },
  ];

  return (
    <section id="rubros" className="section theme-light">
      <div className="center-col">
        <h2>Rubros disponibles</h2>
        <p className="lead centered-p">Diversificá tu inversión sin especializarte en nada.</p>
      </div>

      <div className="rubros-grid">
        {rubros.map(({ title, desc, Icon, img }, i) => {
          const isLast = i === rubros.length - 1;
          return (
            <div key={i} className={`rubro-card ${img ? 'rubro-card-photo' : 'rubro-card-glow liquid-glass'}`}>
              {isLast && <span className="rubro-glow-border" aria-hidden="true" />}
              {img && (
                <div className="rubro-card-bg">
                  <img src={img} alt="" loading="lazy" />
                  <div className="rubro-card-scrim" />
                </div>
              )}
              <div className="rubro-icon"><Icon size={22} /></div>
              <h3>{title}</h3>
              <p className="body-text">{desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
