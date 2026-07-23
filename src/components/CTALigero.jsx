import { LuArrowRight } from 'react-icons/lu';
import Reveal from './Reveal.jsx';
import BuildingsSkyline from './BuildingsSkyline.jsx';

export default function CTALigero() {
  return (
    <Reveal className="cta-light">
      <BuildingsSkyline variant="light" />
      <div className="cta-light-content">
        <h2>Tu inmobiliaria, funcionando sola.</h2>
        <p className="body-text centered-p">Probá Bloki 14 días gratis y descubrí cómo automatizar la captación de clientes y la gestión de alquileres.</p>
        <button className="btn btn-primary btn-lg">Probalo 14 días gratis <LuArrowRight size={16} /></button>
        <div className="fine-print">Sin tarjeta de crédito · Cancelás cuando querés</div>
      </div>
    </Reveal>
  );
}
