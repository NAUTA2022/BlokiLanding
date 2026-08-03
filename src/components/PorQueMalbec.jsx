import { LuShieldCheck, LuLayers, LuScale, LuUsers } from 'react-icons/lu';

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
      desc: 'Fideicomisos, regulación CNV, marcos legales en Argentina, México, Perú. Trazabilidad completa. No es especulación; es inversión.',
      Icon: LuScale,
    },
    {
      title: 'Acceso democrático',
      desc: 'Tickets desde USD 1.000. Sin necesidad de ser experto en ningún rubro. Malbec gestiona todo por vos.',
      Icon: LuUsers,
    },
  ];

  return (
    <section id="por-que-malbec" className="section section-tinted">
      <div className="center-col">
        <h2>Por qué Malbec</h2>
        <p className="lead centered-p">El único marketplace que combina curaduría experta, acceso real y respaldo institucional.</p>
      </div>

      <div className="reasons-grid">
        {reasons.map(({ title, desc, Icon }, i) => (
          <div key={i} className="reason-card">
            <div className="reason-icon"><Icon size={20} /></div>
            <h3>{title}</h3>
            <p className="body-text">{desc}</p>
          </div>
        ))}
      </div>

      <div className="founders-section">
        <h3>Fundadores</h3>
        <div className="founders-grid">
          <div className="founder-card">
            <div className="founder-name">Tobías</div>
            <div className="founder-title">Abogado especializado en Compliance y AML</div>
            <p className="body-text">Certificaciones internacionales en cumplimiento normativo y prevención de lavado de activos.</p>
          </div>
          <div className="founder-card">
            <div className="founder-name">Walter Álvarez</div>
            <div className="founder-title">Fundador y Vendedor de Exchange Cripto Regulado</div>
            <p className="body-text">Experiencia en tokenización de RWA, estructuras legales (SPV, fideicomisos), marcos MSB/VASP en Panamá, Argentina, México y Perú.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
