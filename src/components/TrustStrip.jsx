import Reveal from './Reveal.jsx';

const ITEMS = [
  { num: '24/7', label: 'Atención Inteligente', accent: true },
  { num: 'IA Especializada', label: 'Respuestas automáticas' },
  { num: '1 Plataforma', label: 'Toda la operación centralizada' },
  { num: 'Automatización', label: 'Menos tareas, más tiempo para vender' },
];

export default function TrustStrip() {
  return (
    <Reveal className="trust">
      {ITEMS.map((item, i) => (
        <div className={`trust-item ${i === ITEMS.length - 1 ? 'trust-item-last' : ''}`} key={item.num}>
          <div className={`trust-num ${item.accent ? 'accent' : ''}`}>{item.num}</div>
          <div className="trust-label">{item.label}</div>
        </div>
      ))}
    </Reveal>
  );
}
