import { useEffect, useState } from 'react';

const LINKS = [
  ['#problema', 'Por qué'],
  ['#como-funciona', 'Cómo funciona'],
  ['#rubros', 'Rubros'],
  ['#confianza', 'Confianza'],
  ['#faq', 'FAQ'],
  ['#contacto', 'Contacto'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div className="navbar">
        <div className="navbar-inner">
          <button
            className="navbar-logo"
            onClick={() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            aria-label="Volver al inicio"
          >
            <img className="navbar-logo-img" src="/assets/brand/logo-dark-bg.png" alt="Malbec Capital" />
          </button>
          <div className="navbar-links" data-nav-desktop>
            {LINKS.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </div>
          <div className="navbar-actions">
            <button
              className={`hamburger ${open ? 'is-open' : ''}`}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="hamburger-bar" />
              <span className="hamburger-bar" />
              <span className="hamburger-bar" />
            </button>
            <button className="btn btn-primary">Acceder</button>
          </div>
        </div>
        <div className={`navbar-mobile ${open ? 'is-open' : ''}`}>
          <div className="navbar-mobile-inner">
            {LINKS.map(([href, label], i) => (
              <a key={href} href={href} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}>{label}</a>
            ))}
          </div>
        </div>
      </div>
      <div className={`navbar-backdrop ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
    </>
  );
}
