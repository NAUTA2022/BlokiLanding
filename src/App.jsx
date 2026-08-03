import { useEffect } from 'react';
import GlobalDotField from './components/GlobalDotField.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TrustStrip from './components/TrustStrip.jsx';
import Problema from './components/Problema.jsx';
import ComoFunciona from './components/ComoFunciona.jsx';
import PorQueMalbec from './components/PorQueMalbec.jsx';
import RubrosDisponibles from './components/RubrosDisponibles.jsx';
import ProyectosDestacados from './components/ProyectosDestacados.jsx';
import Confianza from './components/Confianza.jsx';
import Testimonio from './components/Testimonio.jsx';
import FAQSection from './components/FAQSection.jsx';
import CTAFinal from './components/CTAFinal.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    document.title = 'Malbec Capital — Capital Inteligente para Proyectos Reales';
  }, []);

  return (
    <div className="page">
      <GlobalDotField />
      <Navbar />
      <Hero />
      <TrustStrip />
      <Problema />
      <ComoFunciona />
      <PorQueMalbec />
      <RubrosDisponibles />
      <ProyectosDestacados />
      <Confianza />
      <Testimonio />
      <FAQSection />
      <CTAFinal />
      <Footer />
    </div>
  );
}
