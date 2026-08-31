import Reveal from './Reveal.jsx';

const ITEMS = [
  { num: 'USD 1.000+', label: 'Ticket mínimo accesible', accent: true },
  { num: 'Estructura legal', label: 'Respaldo verificado por proyecto' },
  { num: 'Multi-rubro', label: 'Real estate, franquicias, agroindustria' },
  { num: 'Trazable 100%', label: 'Seguimiento en tiempo real' },
];

export default function TrustStrip() {
  return (
    <div className="trust theme-light">
      {ITEMS.map((item, i) => (
        <Reveal as="div" className={`trust-item ${i === ITEMS.length - 1 ? 'trust-item-last' : ''}`} key={item.num}>
          <div className={`trust-num ${item.accent ? 'accent' : ''}`}>{item.num}</div>
          <div className="trust-label">{item.label}</div>
        </Reveal>
      ))}
    </div>
  );
}
