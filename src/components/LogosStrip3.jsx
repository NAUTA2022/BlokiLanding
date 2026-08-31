import { LuBuilding2, LuStore, LuWheat, LuLayers, LuShieldCheck, LuActivity } from 'react-icons/lu';

const ITEMS = [
  { label: 'Real Estate', Icon: LuBuilding2 },
  { label: 'Franquicias', Icon: LuStore },
  { label: 'Agroindustria', Icon: LuWheat },
  { label: 'Multi-rubro', Icon: LuLayers },
  { label: 'Estructura legal', Icon: LuShieldCheck },
  { label: 'Trazable 100%', Icon: LuActivity },
];

export default function LogosStrip3() {
  return (
    <div className="logos3 theme-light">
      {ITEMS.map(({ label, Icon }) => (
        <span className="logos3-item" key={label}>
          <Icon size={16} /> {label}
        </span>
      ))}
    </div>
  );
}
