import { useState } from 'react';
import { LuLayoutGrid, LuArrowLeft, LuArrowRight, LuImage } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import { tourSteps } from '../data.js';

export default function Tour() {
  const [index, setIndex] = useState(0);

  return (
    <div className="section-tinted">
      <Reveal className="tour-wrap">
        <div className="tour-list-col">
          <div>
            {tourSteps.map((step, i) => (
              <div className="tour-step" key={step.title} onClick={() => setIndex(i)}>
                <div className="tour-step-n">0{i + 1}</div>
                <div>
                  <div className="tour-step-title">{step.title}</div>
                  {i === index && <div className="tour-step-desc">{step.desc}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="tour-nav">
            <button className="link-btn" onClick={() => setIndex((i) => (i + tourSteps.length - 1) % tourSteps.length)}>
              <LuArrowLeft size={14} /> Anterior
            </button>
            <button className="link-btn" onClick={() => setIndex((i) => (i + 1) % tourSteps.length)}>
              Siguiente <LuArrowRight size={14} />
            </button>
          </div>
        </div>
        <div className="tour-preview">
          <div className="tour-glow" />
          <div className="tour-top">
            <div className="tour-counter">0{index + 1} / 04</div>
            <div className="tour-grid-icon"><LuLayoutGrid size={18} color="#fff" /></div>
          </div>
          <div className="tour-content">
            <div className="tour-title">{tourSteps[index].title}</div>
            <div className="tour-desc">{tourSteps[index].desc}</div>
            <div className="tour-screenshot">
              <LuImage size={22} />
              <span>Captura de {tourSteps[index].title.toLowerCase()}</span>
            </div>
          </div>
          <div className="tour-dots">
            {tourSteps.map((step, i) => (
              <div key={step.title} className={`tour-dot ${i === index ? 'is-active' : ''}`} />
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
