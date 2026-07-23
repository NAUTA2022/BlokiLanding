import Reveal from './Reveal.jsx';

const RESULTS = [
  { num: '-15 hs', desc: 'Ahorro de tiempo semanal en tareas administrativas.' },
  { num: '< 2 min', desc: 'Tiempo de respuesta con atención 24/7 por IA.' },
  { num: '+40%', desc: 'Visitas concretadas al eliminar el ida y vuelta para coordinar.' },
  { num: '100%', desc: 'Trazabilidad comercial desde el primer mensaje hasta la firma.' },
];

export default function Resultados() {
  return (
    <>
      <Reveal className="section narrow center-text results-head">
        <div className="pill">
          <span className="dot" /> Construido para el sector inmobiliario argentino
        </div>
        <h2>Resultados que hablan por sí solos.</h2>
        <p className="body-text centered-p">Menos tiempo en tareas repetitivas, más operaciones cerradas cada mes.</p>
      </Reveal>
      <div className="results-grid">
        {RESULTS.map((r, i) => (
          <div className={`result-item ${i === RESULTS.length - 1 ? 'result-item-last' : ''}`} key={r.num}>
            <div className="result-num">{r.num}</div>
            <div className="result-desc">{r.desc}</div>
          </div>
        ))}
      </div>
    </>
  );
}
