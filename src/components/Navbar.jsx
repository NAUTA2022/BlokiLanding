import { useEffect, useState } from 'react';

const LINKS = [
  ['#problema', 'Por qué'],
  ['#como-funciona', 'Cómo funciona'],
  ['#rubros', 'Rubros'],
  ['#confianza', 'Confianza'],
  ['#faq', 'FAQ'],
  ['#contacto', 'Contacto'],
];

// Nombres pedidos por el cliente -> alternativa libre (Google Fonts) más cercana en espíritu.
// Solo "Monda" es una coincidencia exacta y gratuita; el resto son fuentes premium (Envato/MyFonts/etc.)
// que no se pueden cargar por CDN, así que se mapean a la opción libre más parecida para poder comparar.
const FONT_OPTIONS = [
  { label: 'Onest (actual)', value: "'Onest', 'Inter', -apple-system, sans-serif" },
  { label: 'Just Sans → Plus Jakarta Sans', value: "'Plus Jakarta Sans', 'Inter', sans-serif" },
  { label: 'Quera → Questrial', value: "'Questrial', 'Inter', sans-serif" },
  { label: 'Monda', value: "'Monda', 'Inter', sans-serif" },
  { label: 'Lenia Sans → Manrope', value: "'Manrope', 'Inter', sans-serif" },
  { label: 'Helvena → Hanken Grotesk', value: "'Hanken Grotesk', 'Inter', sans-serif" },
  { label: 'Grift → Outfit', value: "'Outfit', 'Inter', sans-serif" },
  { label: 'Francy → Instrument Sans', value: "'Instrument Sans', 'Inter', sans-serif" },
  { label: 'Cotton → Familjen Grotesk', value: "'Familjen Grotesk', 'Inter', sans-serif" },
  { label: 'Fraunces (serif)', value: "'Fraunces', 'Georgia', serif" },
  { label: 'Source Serif 4 (serif)', value: "'Source Serif 4', 'Georgia', serif" },
  { label: 'Space Grotesk', value: "'Space Grotesk', 'Inter', sans-serif" },
];

export default function Navbar({ heroVariant = 1, onChangeHeroVariant }) {
  const [open, setOpen] = useState(false);
  const [font, setFont] = useState(FONT_OPTIONS[0].value);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-display', font);
  }, [font]);

  return (
    <>
      <div className="navbar theme-light">
        <div className="navbar-inner">
          <button
            className="navbar-logo"
            onClick={() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            aria-label="Volver al inicio"
          >
            <img className="navbar-logo-img" src="/assets/brand/logo-horizontal-dark.png" alt="Malbec Capital" />
          </button>
          <div className="navbar-links" data-nav-desktop>
            {LINKS.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </div>
          <div className="navbar-actions">
            {onChangeHeroVariant && (
              <div className="hero-variant-toggle" role="tablist" aria-label="Estilo de hero">
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroVariant === 1}
                  className={heroVariant === 1 ? 'is-active' : ''}
                  onClick={() => onChangeHeroVariant(1)}
                >
                  1
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroVariant === 2}
                  className={heroVariant === 2 ? 'is-active' : ''}
                  onClick={() => onChangeHeroVariant(2)}
                >
                  2
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroVariant === 3}
                  className={heroVariant === 3 ? 'is-active' : ''}
                  onClick={() => onChangeHeroVariant(3)}
                >
                  3
                </button>
              </div>
            )}
            <select
              className="font-switcher"
              aria-label="Comparar tipografía de títulos"
              value={font}
              onChange={(e) => setFont(e.target.value)}
            >
              {FONT_OPTIONS.map((opt) => (
                <option key={opt.label} value={opt.value}>{opt.label}</option>
              ))}
            </select>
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
      </div>
      <div className={`navbar-mobile theme-light ${open ? 'is-open' : ''}`}>
        <div className="navbar-mobile-inner">
          {LINKS.map(([href, label], i) => (
            <a key={href} href={href} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}>{label}</a>
          ))}
        </div>
      </div>
      <div className={`navbar-backdrop ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
    </>
  );
}
