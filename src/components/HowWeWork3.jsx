import { LuSearch, LuFileCheck, LuWallet, LuTrendingUp } from 'react-icons/lu';

const STEPS = [
  { Icon: LuSearch, title: 'Elegís un proyecto', desc: 'Explorá proyectos curados de real estate, franquicias y agroindustria, todos evaluados por nuestro equipo experto.' },
  { Icon: LuFileCheck, title: 'Revisás el respaldo legal', desc: 'Cada proyecto tiene estructura legal completa: contrato claro, términos transparentes y detalles de retornos.' },
  { Icon: LuWallet, title: 'Invertís con tu ticket', desc: 'Accedé con tickets bajos (desde USD 1.000) sin necesidad de gestionar nada. Malbec maneja todo desde ahí.' },
  { Icon: LuTrendingUp, title: 'Recibís los retornos', desc: 'Seguí tu inversión en tiempo real con trazabilidad completa, según el cronograma de cada proyecto.' },
];

export default function HowWeWork3() {
  return (
    <section id="como-funciona" className="section theme-light howwework3">
      <div className="howwework3-head">
        <h2>Cómo trabajamos</h2>
        <p className="lead" style={{ marginBottom: 0 }}>Hicimos el proceso de invertir tan simple y transparente como es posible.</p>
      </div>

      <div className="howwework3-layout">
        <div className="howwework3-image">
          <img src="/assets/proyecto-realestate.jpg" alt="" />
        </div>

        <div className="howwework3-list">
          {STEPS.map(({ Icon, title, desc }, i) => (
            <div className="howwework3-item" key={title}>
              <div className="howwework3-icon"><Icon size={18} /></div>
              <div>
                <h3>{title}</h3>
                <p className="body-text">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
