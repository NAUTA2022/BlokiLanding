import { useRef, useState } from 'react';
import { LuShieldCheck, LuLayers, LuScale, LuUsers, LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import useAutoScroll from '../hooks/useAutoScroll.js';

const founders = [
  {
    name: 'Tobías',
    title: 'Abogado especializado en Compliance y AML',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=facearea&facepad=3',
  },
  {
    name: 'Walter Álvarez',
    title: 'Fundador y Vendedor de Exchange Cripto Regulado',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=facearea&facepad=3',
  },
  // Placeholders de ejemplo — reemplazar por miembros reales del equipo.
  {
    name: 'Mariana Sosa',
    title: 'Directora de Operaciones',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=facearea&facepad=3',
  },
  {
    name: 'Bruno Ferreira',
    title: 'Head de Real Estate',
    photo: 'https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?q=80&w=400&auto=format&fit=facearea&facepad=3',
  },
  {
    name: 'Carla Duarte',
    title: 'Head Legal',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=facearea&facepad=3',
  },
  {
    name: 'Ezequiel Paz',
    title: 'Head de Agroindustria',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=facearea&facepad=3',
  },
  {
    name: 'Julieta Reyes',
    title: 'Investor Relations',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=400&auto=format&fit=facearea&facepad=3',
  },
  {
    name: 'Nicolás Ibarra',
    title: 'Head de Franquicias',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=facearea&facepad=3',
  },
];

export default function PorQueMalbec() {
  const reasons = [
    {
      title: 'Experiencia verificada',
      desc: 'Walter cofundó y vendió el primer exchange cripto regulado de Panamá (115K usuarios, 50K+ tarjetas Visa/Mastercard). Tobías es abogado especializado en compliance internacional.',
      Icon: LuShieldCheck,
    },
    {
      title: 'Multi-rubro curado',
      desc: 'No somos un exchange genérico ni una plataforma self-service. Evaluamos cada proyecto, estructuramos legalmente y lo colocamos en el marketplace.',
      Icon: LuLayers,
    },
    {
      title: 'Respaldo legal real',
      desc: 'Estructura legal propia, marcos regulatorios en Argentina, México, Perú. Trazabilidad completa. No es especulación; es inversión.',
      Icon: LuScale,
    },
    {
      title: 'Acceso democrático',
      desc: 'Tickets desde USD 1.000. Sin necesidad de ser experto en ningún rubro. Malbec gestiona todo por vos.',
      Icon: LuUsers,
    },
  ];

  const trackRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);

  useAutoScroll(trackRef, drag, { speed: 0.4 });

  function scroll(dir) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  }

  function onPointerDown(e) {
    if (!trackRef.current) return;
    drag.current = { active: true, startX: e.clientX, startScroll: trackRef.current.scrollLeft, moved: false };
    setIsDragging(true);
    trackRef.current.setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e) {
    if (!drag.current.active || !trackRef.current) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    trackRef.current.scrollLeft = drag.current.startScroll - dx;
  }

  function endDrag() {
    drag.current.active = false;
    setIsDragging(false);
  }

  return (
    <section id="por-que-malbec" className="section section-tinted theme-light">
      <div className="center-col">
        <h2>Por qué Malbec</h2>
        <p className="lead centered-p">El único marketplace que combina curaduría experta, acceso real y respaldo institucional.</p>
      </div>

      <div className="reasons-grid">
        {reasons.map(({ title, desc, Icon }, i) => (
          <div key={i} className="reason-card hover-glass">
            <div className="reason-icon"><Icon size={20} /></div>
            <h3>{title}</h3>
            <p className="body-text">{desc}</p>
          </div>
        ))}
      </div>

      <div className="founders-section">
        <div className="founders-head">
          <h3>Fundadores</h3>
          <div className="founders-nav">
            <button className="proyectos-arrow" aria-label="Anterior" onClick={() => scroll(-1)}><LuChevronLeft size={18} /></button>
            <button className="proyectos-arrow" aria-label="Siguiente" onClick={() => scroll(1)}><LuChevronRight size={18} /></button>
          </div>
        </div>

        <div
          className={`founders-track ${isDragging ? 'is-dragging' : ''}`}
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
        >
          {founders.map((f, i) => (
            <div className="founder-card" key={i}>
              <img className="founder-photo" src={f.photo} alt={f.name} loading="lazy" draggable="false" />
              <div className="founder-overlay">
                <div className="founder-name">{f.name}</div>
                <div className="founder-title">{f.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
