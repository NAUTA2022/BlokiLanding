import { LuInstagram, LuLinkedin } from 'react-icons/lu';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-logo">Bloki.</div>
          <div className="footer-tagline">La plataforma IA para inmobiliarias.</div>
          <a href="mailto:contact@bloki.cloud" className="footer-email">contact@bloki.cloud</a>
          <div className="footer-social">
            <a className="social-icon" href="#" aria-label="Instagram"><LuInstagram size={16} color="#fff" /></a>
            <a className="social-icon" href="#" aria-label="LinkedIn"><LuLinkedin size={16} color="#fff" /></a>
          </div>
        </div>
        <div>
          <div className="footer-heading">PRODUCTO</div>
          <div className="footer-links">
            <a href="#soluciones">Servicio</a>
            <a href="#soluciones">Cómo funciona</a>
            <a href="#producto">Herramientas de IA</a>
            <a href="#precios">Planes</a>
          </div>
        </div>
        <div>
          <div className="footer-heading">COMPAÑÍA</div>
          <div className="footer-links">
            <a href="#contacto">Contacto</a>
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
          </div>
        </div>
        <div>
          <div className="footer-heading">CONTACTO</div>
          <div className="footer-links">
            <a href="mailto:contact@bloki.cloud">contact@bloki.cloud</a>
            <a href="#">bloki.cloud</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Bloki. Todos los derechos reservados.</div>
    </footer>
  );
}
