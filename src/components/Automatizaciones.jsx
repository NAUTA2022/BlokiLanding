import { useState } from 'react';
import { LuUserPlus, LuHistory, LuCalendarCheck, LuFileCheck2 } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import DotField from './DotField.jsx';
import BuildingsSkyline from './BuildingsSkyline.jsx';
import useDotField from '../hooks/useDotField.js';
import { flowStepsBase } from '../data.js';

const ICONS = [LuUserPlus, LuHistory, LuCalendarCheck, LuFileCheck2];

export default function Automatizaciones() {
  const [active, setActive] = useState(0);
  const ActiveIcon = ICONS[active];
  const dots = useDotField();

  return (
    <>
      <div className="automations-hero" ref={dots.ref} onMouseMove={dots.onMouseMove} onMouseLeave={dots.onMouseLeave}>
        <DotField variant="dark" />
        <BuildingsSkyline variant="dark" />
        <div className="automations-glow" />
        <Reveal className="automations-copy">
          <div className="pill pill-dark">
            <span className="dot dot-pulse" /> Automatizá el trabajo repetitivo
          </div>
          <h2 className="light">Del cliente al contrato, sin perder el hilo.</h2>
          <p className="lead lead-dark">Bloki automatiza cada etapa: captación, seguimiento, coordinación y cierre. Todo en una sola plataforma.</p>
        </Reveal>
      </div>
      <div className="section-tinted">
        <Reveal className="section flow-layout">
          <div className="flow-list">
            {flowStepsBase.map((step, i) => {
              const StepIcon = ICONS[i];
              const isActive = i === active;
              return (
                <div
                  key={step.title}
                  className={`flow-list-item ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <div className="flow-list-icon"><StepIcon size={18} /></div>
                  <div className="flow-list-copy">
                    <div className="flow-list-num">Paso 0{i + 1}</div>
                    <div className="flow-list-title">{step.title}</div>
                    <div className="flow-list-short">{step.short}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flow-preview">
            <div className="flow-preview-glow" />
            <div className="flow-preview-icon"><ActiveIcon size={22} /></div>
            <div className="flow-preview-step">Paso 0{active + 1} / 04</div>
            <div className="flow-preview-title">{flowStepsBase[active].title}</div>
            <div className="flow-preview-desc">{flowStepsBase[active].desc}</div>
            <div className="flow-preview-dots">
              {flowStepsBase.map((step, i) => (
                <div key={step.title} className={`flow-preview-dot ${i === active ? 'is-active' : ''}`} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
