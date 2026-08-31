import Reveal from './Reveal.jsx';

const STATS = [
  { num: 'USD 220B', label: 'Capital sin destino claro' },
  { num: '0%', label: 'Retorno real en plazo fijo' },
  { num: '∞', label: 'Riesgo de devaluación' },
];

const CHART_POINTS = '10,28 42,34 74,25 106,40 138,48 170,42 202,58 234,52 266,68 298,62 330,80 350,88';
const CHART_AREA = `M${CHART_POINTS.split(' ').join(' L')} L350,140 L10,140 Z`;
const MONTHS = ['Ene', 'Mar', 'May', 'Jul', 'Sep', 'Nov'];

export default function Problema() {
  return (
    <div id="problema" className="section theme-light">
      <div className="problema-layout">
        <Reveal as="div" className="problema-copy">
          <span className="pill">El problema</span>
          <h2>Los ahorristas argentinos están desprotegidos.</h2>
          <p className="body-text">
            USD 220 mil millones en dólares fuera del sistema bancario (INDEC, 2026). Plazo fijo, dólar quieto.
            Pero la inflación y la devaluación erosionan ese capital todos los días.
          </p>
          <p className="body-text">
            Los instrumentos reales —real estate, franquicias, emprendimientos— seguían siendo inaccesibles:
            tickets altos, intermediarios, sin trazabilidad, riesgo oculto. No había forma de proteger el capital
            en proyectos productivos reales sin ser experto en cada uno.
          </p>
        </Reveal>

        <Reveal as="div" className="problema-chart-panel liquid-glass">
          <div className="problema-chart-head">
            <span className="problema-chart-label">Poder adquisitivo del ahorro en pesos</span>
            <span className="problema-chart-badge">-38% en 12 meses</span>
          </div>

          <svg className="problema-chart-svg" viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="erosionFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="35" x2="360" y2="35" className="problema-chart-grid" />
            <line x1="0" y1="75" x2="360" y2="75" className="problema-chart-grid" />
            <line x1="0" y1="115" x2="360" y2="115" className="problema-chart-grid" />
            <path d={CHART_AREA} fill="url(#erosionFill)" />
            <polyline points={CHART_POINTS} className="problema-chart-line" />
            <circle cx="350" cy="88" r="9" className="problema-chart-dot-ring" />
            <circle cx="350" cy="88" r="5" className="problema-chart-dot" />
          </svg>
          <div className="problema-chart-months">
            {MONTHS.map((m) => <span key={m}>{m}</span>)}
          </div>

          <div className="problema-stat-row">
            {STATS.map((s) => (
              <div className="problema-stat-item" key={s.label}>
                <div className="problem-stat-number">{s.num}</div>
                <div className="problem-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
