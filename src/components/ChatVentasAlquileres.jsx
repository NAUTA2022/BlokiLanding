import { LuHouse, LuWrench, LuPhoneCall, LuUser, LuSend } from 'react-icons/lu';
import Reveal from './Reveal.jsx';

const TASKS = [
  { icon: LuHouse, time: '9:00 AM', title: 'Publicar propiedad: Belgrano 2 amb.', tag: 'Nuevo', color: '#7C3AED', bg: 'rgba(124,58,237,.1)' },
  { icon: LuWrench, time: '11:00 AM', title: 'Reclamo mantenimiento — Edificio Núñez', tag: 'Urgente', color: '#FF5A00', bg: 'rgba(255,90,0,.1)' },
  { icon: LuPhoneCall, time: '4:00 PM', title: 'Llamar a cliente: consulta alquiler', tag: 'Pendiente', color: '#2563EB', bg: 'rgba(37,99,235,.1)' },
];

export default function ChatVentasAlquileres() {
  return (
    <Reveal className="section two-col split">
      <div className="split-pane split-pane-right-border">
        <h3>Nunca más un lead sin respuesta.</h3>
        <p className="body-text">El chat de ventas entiende lenguaje natural, extrae presupuesto, zona y ambientes, y organiza todo en tu pipeline automáticamente.</p>
        <div className="task-card">
          <div className="chat-label">TAREAS DE HOY</div>
          <div className="task-list">
            {TASKS.map((t) => (
              <div className="task-row" key={t.title}>
                <div className="task-icon" style={{ background: t.bg, color: t.color }}><t.icon size={16} /></div>
                <div className="task-info">
                  <div className="task-time">{t.time}</div>
                  <div className="task-title">{t.title}</div>
                </div>
                <div className="task-tag" style={{ color: t.color, background: t.bg }}>{t.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="split-pane split-pane-left-border">
        <h3>Alquileres sin Excel ni planillas sueltas.</h3>
        <p className="body-text">Cobranzas automáticas y liquidaciones para propietarios. El chat de alquileres gestiona consultas de inquilinos y reclamos de mantenimiento.</p>
        <div className="chat-card">
          <div className="chat-widget-head">
            <div className="chat-avatar chat-avatar-alt"><LuUser size={16} /></div>
            <div className="chat-widget-titles">
              <div className="chat-widget-name">Inquilino · Depto. Núñez 3B</div>
              <div className="chat-widget-status"><span className="chat-online-dot" /> En línea</div>
            </div>
          </div>
          <div className="chat-thread">
            <div className="bubble bubble-in-plain chat-in" style={{ animationDelay: '.1s' }}>Hola, el calefactor no funciona desde ayer. ¿Pueden mandar a alguien?</div>
            <div className="bubble bubble-out-accent chat-in" style={{ animationDelay: '.6s' }}>Reclamo registrado. Prioridad alta. El técnico te contacta hoy antes de las 18 hs.</div>
            <div className="bubble bubble-in-plain chat-in" style={{ animationDelay: '1.1s' }}>Perfecto, gracias. ¿Y el alquiler de julio, cuándo vence?</div>
            <div className="bubble bubble-out-accent chat-in" style={{ animationDelay: '1.6s' }}>Vence el 5 de julio. Monto $320.000. Te envío el CBU para transferir.</div>
          </div>
          <div className="chat-input-bar">
            <div className="chat-input-field">Escribí un mensaje…</div>
            <button className="chat-send-btn" type="button" aria-label="Enviar"><LuSend size={16} /></button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
