import { useState } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { proyectosDestacados } from '../data.js';

const PAGE_SIZE = 3;
const PAGES = Math.ceil(proyectosDestacados.length / PAGE_SIZE);

export default function Catalog3() {
  const [page, setPage] = useState(0);
  const items = proyectosDestacados.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  function go(dir) {
    setPage((p) => (p + dir + PAGES) % PAGES);
  }

  return (
    <section id="proyectos" className="section wide theme-light catalog3">
      <div className="catalog3-head">
        <div>
          <h2>Catálogo de proyectos</h2>
          <p className="lead" style={{ marginBottom: 0 }}>Una selección curada para tu próxima inversión.</p>
        </div>
        <div className="catalog3-nav">
          <button className="catalog3-arrow catalog3-arrow-outline" aria-label="Anterior" onClick={() => go(-1)}>
            <LuChevronLeft size={18} />
          </button>
          <button className="catalog3-arrow catalog3-arrow-fill" aria-label="Siguiente" onClick={() => go(1)}>
            <LuChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="catalog3-grid">
        {items.map((p, i) => (
          <div className="catalog3-card" key={page + '-' + i}>
            <div className="catalog3-img"><img src={p.img} alt={p.title} loading="lazy" /></div>
            <h3>{p.title}</h3>
            <p className="catalog3-meta">{p.rubro} · Desde {p.ticket}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
