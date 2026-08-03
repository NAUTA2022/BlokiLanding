import { LuInstagram, LuLinkedin } from 'react-icons/lu';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <img className="footer-logo-img" src="/assets/brand/logo-dark-bg.png" alt="Malbec Capital" />
          <div className="footer-tagline">Capital inteligente para proyectos reales.</div>
          <a href="mailto:hola@malbec.capital" className="footer-email">hola@malbec.capital</a>
          <div className="footer-social">
            <a className="social-icon" href="#" aria-label="Instagram"><LuInstagram size={16} /></a>
            <a className="social-icon" href="#" aria-label="LinkedIn"><LuLinkedin size={16} /></a>
          </div>
        </div>
        <div>
          <div className="footer-heading">PLATAFORMA</div>
          <div className="footer-links">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#rubros">Rubros</a>
            <a href="#confianza">Seguridad</a>
            <a href="#faq">FAQ</a>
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
          <div className="footer-heading">INVERSIÓN</div>
          <div className="footer-links">
            <a href="mailto:hola@malbec.capital">hola@malbec.capital</a>
            <a href="#">malbec.capital</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Malbec Capital. Todos los derechos reservados.</div>
    </footer>
  );
}
