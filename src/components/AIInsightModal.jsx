import { useEffect, useState } from 'react';
import { LuX, LuSparkles } from 'react-icons/lu';
import { crmContacts } from '../data.js';

export default function AIInsightModal({ onClose }) {
  const [phase, setPhase] = useState('thinking');
  const ranked = [...crmContacts].sort((a, b) => b.interest - a.interest);
  const top = ranked[0];

  useEffect(() => {
    const t = setTimeout(() => setPhase('result'), 1100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div className="modal-head-left">
            <div className="modal-logo"><LuSparkles size={16} /></div>
            <div>
              <div className="modal-title">Asistente IA de Bloki</div>
              <div className="modal-subtitle">¿Qué clientes se interesaron esta semana?</div>
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Cerrar"><LuX size={18} /></button>
        </div>

        <div className="modal-body">
          {phase === 'thinking' ? (
            <div className="modal-thinking">
              <span className="modal-thinking-dot" />
              <span className="modal-thinking-dot" />
              <span className="modal-thinking-dot" />
              Analizando conversaciones y ordenando por interés…
            </div>
          ) : (
            <>
              <div className="modal-ranked-list">
                {ranked.map((c, i) => (
                  <div className="modal-ranked-row" key={c.name} style={{ animationDelay: `${i * 90}ms` }}>
                    <div className="modal-rank">{i + 1}</div>
                    <img src={c.img} alt="" className="modal-ranked-img" />
                    <div className="modal-ranked-info">
                      <div className="modal-ranked-name">{c.name}</div>
                      <div className="modal-ranked-property">{c.property}</div>
                    </div>
                    <div className="modal-ranked-bar">
                      <div className="modal-ranked-bar-fill" style={{ width: `${c.interest}%` }} />
                    </div>
                    <div className="modal-ranked-pct">{c.interest}%</div>
                  </div>
                ))}
              </div>
              <div className="modal-summary">
                <span className="crm-detail-ai-badge">Resumen IA</span>
                El cliente más interesado es <strong>{top.name}</strong> ({top.interest}% de interés), buscando {top.property.toLowerCase()} con un presupuesto de {top.budget}. {top.aiSummary}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
