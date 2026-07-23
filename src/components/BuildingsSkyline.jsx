const BUILDINGS = [
  { x: 0, w: 70, h: 90 }, { x: 74, w: 44, h: 130 }, { x: 122, w: 60, h: 70 },
  { x: 186, w: 50, h: 160 }, { x: 240, w: 38, h: 100 }, { x: 282, w: 66, h: 190 },
  { x: 352, w: 46, h: 120 }, { x: 402, w: 58, h: 80 }, { x: 464, w: 40, h: 150 },
  { x: 508, w: 72, h: 220 }, { x: 584, w: 48, h: 110 }, { x: 636, w: 56, h: 170 },
  { x: 696, w: 44, h: 90 }, { x: 744, w: 64, h: 200 }, { x: 812, w: 50, h: 130 },
  { x: 866, w: 40, h: 160 }, { x: 910, w: 60, h: 100 }, { x: 974, w: 46, h: 180 },
  { x: 1024, w: 70, h: 140 }, { x: 1098, w: 42, h: 210 }, { x: 1144, w: 58, h: 90 },
  { x: 1206, w: 50, h: 150 }, { x: 1260, w: 64, h: 120 }, { x: 1328, w: 46, h: 180 },
  { x: 1378, w: 62, h: 100 },
];

function windowsFor(b) {
  const cols = Math.max(2, Math.floor(b.w / 16));
  const rows = Math.max(2, Math.floor(b.h / 20));
  const top = 220 - b.h;
  const cells = [];
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push(
        <rect
          key={`${b.x}-${r}-${c}`}
          className="skyline-window"
          x={b.x + 6 + c * (b.w / cols)}
          y={top + 10 + r * (b.h / rows)}
          width={(b.w / cols) * 0.45}
          height={(b.h / rows) * 0.4}
          fill="currentColor"
          opacity={(r + c) % 3 === 0 ? 0 : 1}
        />
      );
    }
  }
  return cells;
}

export default function BuildingsSkyline({ variant = 'light' }) {
  return (
    <svg
      className={`buildings-skyline buildings-skyline-${variant}`}
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {BUILDINGS.map((b) => {
        const doorW = Math.min(10, b.w * 0.22);
        return (
          <g className="skyline-building" key={b.x}>
            <rect x={b.x} y={220 - b.h} width={b.w} height={b.h} fill="currentColor" className="skyline-body" />
            {windowsFor(b)}
            <rect
              className="skyline-door"
              x={b.x + b.w / 2 - doorW / 2}
              y={220 - 14}
              width={doorW}
              height={14}
              fill="currentColor"
            />
          </g>
        );
      })}
    </svg>
  );
}
