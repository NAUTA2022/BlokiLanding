import { useState } from 'react';
import { LuCheck, LuChevronDown } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import { pricingRaw } from '../data.js';

export default function Pricing() {
  const [expanded, setExpanded] = useState({});

  return (
    <Reveal as="div" id="precios" className="section wide">
      <h2 className="center">Un plan para cada etapa de tu inmobiliaria.</h2>
      <p className="body-text center">Escalá de un usuario a un equipo completo sin cambiar de sistema.</p>
      <div className="pricing-grid">
        {pricingRaw.map((p) => {
          const isOpen = !!expanded[p.name];
          return (
            <div className={`plan-card ${p.dark ? 'plan-dark' : ''}`} key={p.name}>
              <div className="plan-head">
                <div className="plan-name">{p.name}</div>
                {p.badge && <div className="plan-badge">{p.badge}</div>}
              </div>
              <div className="plan-users">{p.users}</div>
              <div className="plan-price">{p.price}</div>
              <div className="plan-price-noiva">{p.priceNoIva}</div>
              <button className="btn plan-cta">{p.cta}</button>
              <div className="plan-features">
                {p.features.map((f) => (
                  <div className="plan-feature" key={f}>
                    <LuCheck className="check" size={14} />{f}
                  </div>
                ))}
                {isOpen && p.moreFeatures.map((f) => (
                  <div className="plan-feature" key={f}>
                    <LuCheck className="check" size={14} />{f}
                  </div>
                ))}
              </div>
              <button
                className="plan-expand"
                onClick={() => setExpanded((prev) => ({ ...prev, [p.name]: !prev[p.name] }))}
              >
                {isOpen ? 'Ver menos' : `Ver todas las funciones (+${p.moreFeatures.length})`}
                <LuChevronDown size={14} className={`plan-expand-chevron ${isOpen ? 'is-open' : ''}`} />
              </button>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
