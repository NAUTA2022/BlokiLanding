import { useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import { faqs } from '../data.js';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Reveal as="div" id="recursos" className="section two-col faq-layout">
      <div>
        <h2>Preguntas frecuentes</h2>
        <p className="body-text">Todo lo que necesitás saber para empezar a usar Bloki en tu inmobiliaria.</p>
        <div className="contact-card">
          <div className="contact-title">¿Tenés alguna consulta?</div>
          <div className="contact-sub">Completá el formulario y te respondemos a la brevedad.</div>
          <div className="contact-row">
            <input type="text" placeholder="Nombre" />
            <input type="email" placeholder="Email" />
          </div>
          <textarea placeholder="¿En qué podemos ayudarte?" rows="3" />
          <button className="btn btn-primary">Enviar mensaje</button>
        </div>
      </div>
      <div>
        {faqs.map((f, i) => {
          const open = i === openIndex;
          return (
            <div className={`faq-item ${open ? 'is-open' : ''}`} key={f.q}>
              <div className="faq-question" onClick={() => setOpenIndex(open ? -1 : i)}>
                <div className="faq-question-text">{f.q}</div>
                <LuChevronDown className="faq-chevron" size={18} />
              </div>
              {open && <div className="faq-answer">{f.a}</div>}
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
