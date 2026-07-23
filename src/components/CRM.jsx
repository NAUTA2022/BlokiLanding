import { useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import DotField from './DotField.jsx';
import useDotField from '../hooks/useDotField.js';
import { crmContacts } from '../data.js';

export default function CRM() {
  const dots = useDotField();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div ref={dots.ref} onMouseMove={dots.onMouseMove} onMouseLeave={dots.onMouseLeave} style={{ position: 'relative' }}>
      <DotField variant="light" />
      <Reveal className="section two-col" style={{ position: 'relative' }}>
        <div className="crm-table-wrap order-2">
          <div className="chat-label">CLIENTES</div>
          <div className="crm-table">
            <div className="crm-table-head">
              <div>Cliente</div>
              <div>Propiedad de interés</div>
              <div>Capital</div>
              <div>Estado</div>
            </div>
            {crmContacts.map((c, i) => {
              const open = i === openIndex;
              return (
                <div className={`crm-table-row ${open ? 'is-open' : ''}`} key={c.name}>
                  <div className="crm-table-line" onClick={() => setOpenIndex(open ? -1 : i)}>
                    <div className="crm-table-client">
                      <img src={c.img} alt="" />
                      <span>{c.name}</span>
                    </div>
                    <div className="crm-table-cell">{c.property}</div>
                    <div className="crm-table-cell">{c.budget}</div>
                    <div className="crm-table-cell">
                      <span className={`tag ${c.statusClass}`}>{c.status}</span>
                      <LuChevronDown className="crm-table-chevron" size={16} />
                    </div>
                  </div>
                  {open && (
                    <div className="crm-detail">
                      <div className="crm-detail-interest">
                        <div className="crm-detail-interest-bar">
                          <div className="crm-detail-interest-fill" style={{ width: `${c.interest}%` }} />
                        </div>
                        <span>{c.interest}% interés estimado</span>
                      </div>
                      <div className="crm-detail-notes"><strong>Notas:</strong> {c.notes}</div>
                      <div className="crm-detail-ai">
                        <span className="crm-detail-ai-badge">Resumen IA</span>
                        {c.aiSummary}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="order-1">
          <h2>Todo conectado. Nada perdido.</h2>
          <p className="body-text">Cada cliente, propiedad, conversación, tarea y documento permanece vinculado dentro del mismo sistema. Todo el historial de una operación está disponible en segundos, para cualquier integrante del equipo.</p>
        </div>
      </Reveal>
    </div>
  );
}
