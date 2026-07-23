import { LuClock, LuZap, LuUserCheck, LuDatabase, LuCalendarCheck, LuShare2, LuSend } from 'react-icons/lu';
import Reveal from './Reveal.jsx';

const CHECKS = [
  { icon: LuClock, text: 'Atención 24 horas' },
  { icon: LuZap, text: 'Respuestas inmediatas' },
  { icon: LuUserCheck, text: 'Precalificación automática' },
  { icon: LuDatabase, text: 'Captura de datos' },
  { icon: LuCalendarCheck, text: 'Agenda visitas' },
  { icon: LuShare2, text: 'Derivación inteligente' },
];

export default function IASection() {
  return (
    <div className="section-tinted">
      <Reveal className="section two-col">
        <div>
          <h2>La Inteligencia Artificial que entiende el negocio inmobiliario.</h2>
          <p className="body-text">Responde consultas sobre propiedades, precios y disponibilidad, precalifica clientes en segundos y deriva a tu equipo comercial únicamente los contactos con intención real de compra. Mientras vos descansás, Bloki sigue generando oportunidades.</p>
          <div className="check-grid">
            {CHECKS.map(({ icon: Icon, text }) => (
              <div className="check-item" key={text}>
                <span className="check-icon"><Icon size={15} /></span>
                {text}
              </div>
            ))}
          </div>
        </div>
        <div className="chat-card">
          <div className="chat-widget-head">
            <div className="chat-avatar"><img src="/assets/logo-bloki.png" alt="" className="chat-widget-logo" /></div>
            <div className="chat-widget-titles">
              <div className="chat-widget-name">Asistente IA · Apto. Palermo</div>
              <div className="chat-widget-status"><span className="chat-online-dot" /> En línea</div>
            </div>
          </div>
          <div className="chat-thread">
            <div className="bubble bubble-out chat-in" style={{ animationDelay: '.1s' }}>Hola, ¿sigue disponible el apartamento?</div>
            <div className="bubble bubble-in chat-in" style={{ animationDelay: '.5s' }}>Sí, se encuentra disponible. Tiene 2 habitaciones, 82 m² y parqueadero privado. ¿Querés agendar una visita?</div>
            <div className="bubble bubble-out chat-in" style={{ animationDelay: '.9s' }}>Sí</div>
            <div className="bubble bubble-in chat-in" style={{ animationDelay: '1.3s' }}>Perfecto. ¿Preferís mañana por la tarde o el jueves por la mañana?</div>
          </div>
          <div className="chat-quick-replies">
            <div className="suggestion-pill">Mañana por la tarde</div>
            <div className="suggestion-pill">Jueves por la mañana</div>
          </div>
          <div className="chat-input-bar">
            <div className="chat-input-field">Escribí un mensaje…</div>
            <button className="chat-send-btn" type="button" aria-label="Enviar"><LuSend size={16} /></button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
