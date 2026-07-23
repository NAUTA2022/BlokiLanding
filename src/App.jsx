import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TrustStrip from './components/TrustStrip.jsx';
import Problema from './components/Problema.jsx';
import Solucion from './components/Solucion.jsx';
import Comparativa from './components/Comparativa.jsx';
import Funcionalidades from './components/Funcionalidades.jsx';
import Pricing from './components/Pricing.jsx';
import IASection from './components/IASection.jsx';
import ChatVentasAlquileres from './components/ChatVentasAlquileres.jsx';
import CRM from './components/CRM.jsx';
import Integraciones from './components/Integraciones.jsx';
import Automatizaciones from './components/Automatizaciones.jsx';
import DashboardEjecutivo from './components/DashboardEjecutivo.jsx';
import Resultados from './components/Resultados.jsx';
import Tour from './components/Tour.jsx';
import Beneficios from './components/Beneficios.jsx';
import Testimonio from './components/Testimonio.jsx';
import FAQSection from './components/FAQSection.jsx';
import CTAFinal from './components/CTAFinal.jsx';
import CTALigero from './components/CTALigero.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    document.title = 'Bloki — El Sistema Operativo Inteligente para Inmobiliarias';
  }, []);

  return (
    <div className="page">
      <Navbar />
      <Hero />
      <TrustStrip />
      <Problema />
      <Solucion />
      <Comparativa />
      <Funcionalidades />
      <Pricing />
      <IASection />
      <ChatVentasAlquileres />
      <CRM />
      <Integraciones />
      <Automatizaciones />
      <DashboardEjecutivo />
      <Resultados />
      <Tour />
      <Beneficios />
      <Testimonio />
      <FAQSection />
      <CTAFinal />
      <CTALigero />
      <Footer />
    </div>
  );
}
