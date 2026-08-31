import { useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import { faqs } from '../data.js';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div id="faq" className="section two-col faq-layout theme-light">
      <Reveal as="div">
        <h2 className="center">Preguntas frecuentes</h2>
        <p className="body-text center">Todo lo que necesitás saber para empezar a invertir en Malbec.</p>
        <div className="contact-card">
          <div className="contact-title center">¿Tenés una pregunta?</div>
          <div className="contact-sub center">Escribinos y te respondemos a la brevedad.</div>
          <div className="contact-row">
            <input type="text" placeholder="Nombre" />
            <input type="email" placeholder="Email" />
          </div>
          <textarea placeholder="Tu pregunta" rows="3" />
          <button className="btn btn-primary">Enviar</button>
        </div>
      </Reveal>
      <Reveal as="div">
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
      </Reveal>
    </div>
  );
}
