import { LuCheck, LuX } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import { comparativaRows } from '../data.js';

export default function Comparativa() {
  return (
    <Reveal className="section narrow">
      <h2 className="center">La diferencia entre administrar una inmobiliaria y hacerla crecer.</h2>
      <div className="compare">
        <div className="compare-head">
          <div className="compare-head-trad">Inmobiliaria Tradicional</div>
          <div className="compare-head-bloki">
            <img src="/assets/logo-bloki.png" alt="Bloki" className="compare-head-logo" />
          </div>
        </div>
        <div className="compare-body">
          {comparativaRows.map((row) => (
            <div className="compare-row" key={row.trad}>
              <div className="compare-trad">
                <span className="compare-badge compare-badge-x"><LuX size={12} /></span>
                {row.trad}
              </div>
              <div className="compare-bloki">
                <span className="compare-badge compare-badge-check"><LuCheck size={12} /></span>
                {row.bloki}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="callout">Escalá tu inmobiliaria sin sumar complejidad.</p>
    </Reveal>
  );
}
