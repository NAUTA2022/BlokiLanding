import { useEffect, useRef, useState } from 'react';
import { LuFileCheck2, LuCalendarCheck, LuUserPlus, LuMessageCircle, LuHouse, LuBadgeDollarSign, LuStar, LuPhoneCall, LuMailCheck, LuClipboardCheck, LuX } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import DotField from './DotField.jsx';
import useDotField from '../hooks/useDotField.js';
import { activityPool } from '../data.js';

const ICONS = {
  contract: LuFileCheck2, visit: LuCalendarCheck, lead: LuUserPlus, message: LuMessageCircle,
  property: LuHouse, payment: LuBadgeDollarSign, review: LuStar, call: LuPhoneCall,
  mail: LuMailCheck, task: LuClipboardCheck,
};

const KPIS = [
  { label: 'Ventas del mes', value: '$482K' },
  { label: 'Clientes activos', value: '1,204' },
  { label: 'Conversaciones', value: '3,850' },
  { label: 'Conversión', value: '18.6%', accent: true },
];

const BARS = [45, 60, 50, 75, 65, 95];

let uid = 0;
function nextId() { uid += 1; return uid; }
function pull(indexRef) {
  const template = activityPool[indexRef.current % activityPool.length];
  indexRef.current += 1;
  return { id: nextId(), ...template };
}

export default function DashboardEjecutivo() {
  const dots = useDotField();
  const poolIndex = useRef(0);
  const [items, setItems] = useState(() => {
    poolIndex.current = 3;
    return [pull({ current: 0 }), pull({ current: 1 }), pull({ current: 2 })];
  });

  function dismiss(id) {
    setItems((prev) => [...prev.filter((it) => it.id !== id), pull(poolIndex)]);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) => {
        if (prev.length === 0) return prev;
        const [, ...rest] = prev;
        return [...rest, pull(poolIndex)];
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="section-tinted" ref={dots.ref} onMouseMove={dots.onMouseMove} onMouseLeave={dots.onMouseLeave} style={{ position: 'relative' }}>
      <DotField variant="light" />
      <Reveal className="section" style={{ position: 'relative' }}>
        <div className="center-text">
          <h2>Toda tu inmobiliaria en tiempo real.</h2>
          <p className="body-text centered-p">Conversaciones, propiedades, clientes, vendedores y métricas desde un único panel diseñado para dar visión completa del negocio.</p>
        </div>
        <div className="dashboard-card">
          <div className="dashboard-kpis">
            {KPIS.map((k) => (
              <div className="kpi" key={k.label}>
                <div className="kpi-label">{k.label}</div>
                <div className={`kpi-value ${k.accent ? 'accent' : ''}`}>{k.value}</div>
              </div>
            ))}
          </div>
          <div className="dashboard-bottom">
            <div className="chart-panel">
              <div className="panel-label">VENTAS · ÚLTIMOS 6 MESES</div>
              <div className="bars">
                {BARS.map((h, i) => (
                  <div key={i} className={`bar ${i >= 4 ? 'bar-accent' : ''}`} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="activity-panel">
              <div className="panel-label">ACTIVIDAD RECIENTE</div>
              <div className="notif-list">
                {items.map((item) => {
                  const Icon = ICONS[item.icon];
                  return (
                    <div className="notif-item" key={item.id}>
                      <div className="notif-icon"><Icon size={13} /></div>
                      <div className="notif-text">{item.text}</div>
                      <button className="notif-dismiss" onClick={() => dismiss(item.id)} aria-label="Descartar">
                        <LuX size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
