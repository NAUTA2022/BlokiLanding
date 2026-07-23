import { LuSparkles, LuContact, LuHouse, LuZap, LuFileText, LuUserCog, LuNetwork, LuLayoutDashboard } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import DotField from './DotField.jsx';
import useDotField from '../hooks/useDotField.js';

const FEATURES = [
  { icon: LuSparkles, title: 'Inteligencia Artificial', desc: 'Respondé consultas, calificá leads y recomendá propiedades automáticamente, las 24 horas.' },
  { icon: LuContact, title: 'CRM Especializado', desc: 'Gestioná propietarios, compradores, inquilinos y oportunidades en un solo lugar.' },
  { icon: LuHouse, title: 'Gestión de Propiedades', desc: 'Cartera centralizada con imágenes, documentación y disponibilidad.' },
  { icon: LuZap, title: 'Automatizaciones', desc: 'Flujos inteligentes para seguimientos, recordatorios y asignaciones.' },
  { icon: LuFileText, title: 'Contratos y Documentación', desc: 'Toda la documentación de cada operación, siempre disponible para el equipo.' },
  { icon: LuUserCog, title: 'Gestión de Equipos', desc: 'Permisos, métricas y seguimiento de desempeño para todo el equipo.' },
  { icon: LuNetwork, title: 'Red Colaborativa', desc: 'Compartí propiedades con otras inmobiliarias y generá más negocio.' },
  { icon: LuLayoutDashboard, title: 'Dashboard Ejecutivo', desc: 'Métricas claras e indicadores en tiempo real para decidir mejor.' },
];

export default function Funcionalidades() {
  const dots = useDotField();
  return (
    <div id="funcionalidades" ref={dots.ref} onMouseMove={dots.onMouseMove} onMouseLeave={dots.onMouseLeave} style={{ position: 'relative' }}>
      <DotField variant="light" />
      <Reveal className="section" style={{ position: 'relative' }}>
        <h2 className="center">Todo lo que necesita una inmobiliaria moderna.</h2>
        <div className="feature-grid">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div className="feature-card" key={title}>
              <div className="feature-icon"><Icon size={20} color="var(--orange)" strokeWidth={2} /></div>
              <div className="feature-title">{title}</div>
              <div className="feature-desc">{desc}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
