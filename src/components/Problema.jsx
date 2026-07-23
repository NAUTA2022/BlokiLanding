import Reveal from './Reveal.jsx';

export default function Problema() {
  return (
    <Reveal as="div" id="producto" className="section two-col">
      <div>
        <h2>Hoy las inmobiliarias trabajan con demasiadas herramientas.</h2>
        <p className="body-text">Cada consulta llega por un canal distinto, los clientes se organizan en planillas y los seguimientos dependen de tareas manuales. La información queda dispersa entre WhatsApp, Drive y Excel — y ese desorden hace que se pierdan oportunidades de negocio.</p>
      </div>
      <div className="integrations-hub">
        <img src="/assets/integrations-hub.png" alt="Bloki integra WhatsApp, Google Drive, Excel y Contactos" />
      </div>
    </Reveal>
  );
}
