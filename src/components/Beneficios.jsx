import { LuCheck } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import { beneficios } from '../data.js';

export default function Beneficios() {
  return (
    <Reveal className="section narrow">
      <h2 className="center">La plataforma que multiplica la capacidad de tu inmobiliaria.</h2>
      <div className="benefits-grid">
        {beneficios.map((text) => (
          <div className="benefit-item" key={text}>
            <span className="benefit-check"><LuCheck size={12} color="var(--orange)" strokeWidth={3} /></span>
            <span className="benefit-text">{text}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
