import Reveal from './Reveal.jsx';

export default function Problema() {
  return (
    <Reveal as="div" id="problema" className="section">
      <div className="center-col">
        <h2>Los ahorristas argentinos están desprotegidos.</h2>
        <p className="body-text centered-p">USD 220 mil millones en dólares fuera del sistema bancario (INDEC, 2026). Plazo fijo, dólar quieto. Pero la inflación y la devaluación erosionan ese capital todos los días. Los instrumentos reales (real estate, franquicias, emprendimientos) seguían siendo inaccesibles: tickets altos, intermediarios, sin trazabilidad, riesgo oculto. No había forma de proteger el capital en proyectos productivos reales sin ser experto en cada uno.</p>
      </div>
      <div className="problem-visual">
        <div className="problem-stat">
          <div className="problem-stat-number">USD 220B</div>
          <div className="problem-stat-label">Capital sin destino claro</div>
        </div>
        <div className="problem-stat">
          <div className="problem-stat-number">0%</div>
          <div className="problem-stat-label">Retorno real en plazo fijo</div>
        </div>
        <div className="problem-stat">
          <div className="problem-stat-number">∞</div>
          <div className="problem-stat-label">Riesgo de devaluación</div>
        </div>
      </div>
    </Reveal>
  );
}
