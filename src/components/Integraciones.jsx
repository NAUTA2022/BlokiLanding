import { useState } from 'react';
import { LuSparkles, LuPlus, LuArrowRight } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import AIInsightModal from './AIInsightModal.jsx';
import { WhatsAppIcon, GoogleIcon, ExcelIcon, GmailIcon, CalendarIcon } from './BrandIcon.jsx';

const SUGGESTIONS = ['¿Qué agente produce más?', '¿Cuántos leads esta semana?', '¿Qué clientes no respondieron?'];

export default function Integraciones() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="section-tinted">
      <Reveal className="section two-col split">
        <div className="split-pane split-pane-right-border">
          <h3>Se integra con las herramientas que ya usás.</h3>
          <p className="body-text">Google Calendar, Google Drive, WhatsApp Business, Excel y email. Todo conectado para que no tengas que cambiar tu forma de trabajar.</p>
          <div className="orbit orbit-5">
            <div className="orbit-ring orbit-ring-1" />
            <div className="orbit-ring orbit-ring-2" />
            <div className="orbit-ring orbit-ring-3" />
            <div className="orbit-center"><LuSparkles size={26} color="var(--orange)" /></div>
            <div className="orbit-spin">
              <div className="orbit-node orbit-node-whatsapp"><WhatsAppIcon size={20} /></div>
              <div className="orbit-node orbit-node-email"><GmailIcon size={20} /></div>
              <div className="orbit-node orbit-node-google"><GoogleIcon size={18} /></div>
              <div className="orbit-node orbit-node-calendar"><CalendarIcon size={18} /></div>
              <div className="orbit-node orbit-node-excel"><ExcelIcon size={20} /></div>
            </div>
          </div>
        </div>
        <div className="split-pane split-pane-left-border">
          <h3>Tu asistente que redacta, resume y analiza.</h3>
          <p className="body-text">Genera descripciones de propiedades, resume conversaciones de WhatsApp y analiza contratos para sacar borradores listos para firmar.</p>
          <div className="assistant-card">
            <div className="assistant-head">
              <div className="assistant-head-left">
                <div className="assistant-plus"><LuPlus size={16} /></div>
                <div className="assistant-title">Preguntale a tu asistente IA</div>
              </div>
              <div className="credits-pill">50 créditos</div>
            </div>
            <div className="assistant-question">¿Qué tipo de clientes se interesaron esta semana?</div>
            <div className="assistant-suggestions">
              {SUGGESTIONS.map((s) => <div className="suggestion-pill" key={s}>{s}</div>)}
            </div>
            <button className="btn btn-dark assistant-ask" onClick={() => setModalOpen(true)}>Preguntar <LuArrowRight size={14} /></button>
            <div className="clearfix" />
          </div>
        </div>
      </Reveal>
      {modalOpen && <AIInsightModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}
