import Reveal from './Reveal.jsx';
import { testimonials } from '../data.js';

const LOOP = [...testimonials, ...testimonials];

export default function Testimonio() {
  return (
    <div className="section-tinted testimonial-section">
      <Reveal className="testimonial-header">
        <h2 className="center">Lo que dicen las inmobiliarias que ya usan Bloki.</h2>
        <p className="body-text center">Más de 100 equipos comerciales centralizaron su operación con Bloki.</p>
      </Reveal>
      <div className="testimonial-track">
        <div className="testimonial-track-inner">
          {LOOP.map((t, i) => (
            <div className="testimonial-card" key={`${t.name}-${i}`}>
              <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-author">
                <img className="avatar" src={`/assets/avatars/avatar-${t.avatarSeed}.png`} alt={t.name} />
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="testimonial-fade testimonial-fade-left" />
      <div className="testimonial-fade testimonial-fade-right" />
    </div>
  );
}
