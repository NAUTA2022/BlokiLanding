import { useEffect, useState } from 'react';
import GlobalGridField from './components/GlobalGridField.jsx';
import GrainOverlay from './components/GrainOverlay.jsx';
import CursorFollower from './components/CursorFollower.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Hero2 from './components/Hero2.jsx';
import Hero3 from './components/Hero3.jsx';
import About3 from './components/About3.jsx';
import LogosStrip3 from './components/LogosStrip3.jsx';
import Catalog3 from './components/Catalog3.jsx';
import HowWeWork3 from './components/HowWeWork3.jsx';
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
  const [heroVariant, setHeroVariant] = useState(1);

  useEffect(() => {
    document.title = 'Malbec Capital — Capital Inteligente para Proyectos Reales';
  }, []);

  return (
    <div className={`page ${heroVariant === 2 ? 'design-v2' : ''} ${heroVariant === 3 ? 'design-v3' : ''}`}>
      <GlobalGridField />
      <CursorFollower />
      <GrainOverlay />
      <Navbar heroVariant={heroVariant} onChangeHeroVariant={setHeroVariant} />

      {heroVariant === 3 ? (
        <>
          <Hero3 />
          <About3 />
          <LogosStrip3 />
          <Catalog3 />
          <HowWeWork3 />
          <RubrosDisponibles />
          <Confianza />
          <Testimonio />
          <FAQSection />
          <CTAFinal />
        </>
      ) : (
        <>
          {heroVariant === 1 && <Hero />}
          {heroVariant === 2 && <Hero2 />}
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
        </>
      )}

      <Footer />
    </div>
  );
}
