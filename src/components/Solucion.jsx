import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';
import DotField from './DotField.jsx';
import useDotField from '../hooks/useDotField.js';

const CHIPS = ['Bloki', 'Clientes', 'Propiedades', 'Conversaciones', 'Documentación', 'Automatizaciones', 'Vendedores', 'Indicadores'];

export default function Solucion() {
  const dots = useDotField();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((i) => (i + 1) % CHIPS.length);
    }, 1600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="soluciones" className="section-tinted" ref={dots.ref} onMouseMove={dots.onMouseMove} onMouseLeave={dots.onMouseLeave} style={{ position: 'relative' }}>
      <DotField variant="light" />
      <Reveal className="section" style={{ position: 'relative' }}>
        <div className="center-col">
          <h2>Una sola plataforma para administrar todo.</h2>
          <p className="body-text">Bloki conecta cada área de tu inmobiliaria en un único ecosistema: todo centralizado, todo sincronizado, todo funcionando desde el mismo lugar.</p>
          <div className="chip-row">
            {CHIPS.map((c, i) => (
              <div className={`chip ${i === active ? 'chip-primary chip-glow' : ''}`} key={c}>{c}</div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
