import type { TypologyId, Unit } from "@/lib/data";
import { BACK, FRONT } from "./floor-plate";

type Room = [name: string, x: number, y: number, w: number, h: number];

const ROOMS: Record<TypologyId, Room[]> = {
  "1-ambiente": [
    ["COCINA", 0, 0, 300, 170], ["BAÑO", 300, 0, 220, 170], ["INGRESO", 520, 0, 200, 170],
    ["AMBIENTE", 0, 170, 720, 258], ["BALCÓN", 0, 428, 720, 72],
  ],
  "2-ambientes": [
    ["DORMITORIO", 0, 0, 330, 235], ["BAÑO", 330, 0, 205, 235], ["TOILETTE", 535, 0, 185, 118], ["INGRESO", 535, 118, 185, 117],
    ["ESTAR", 0, 235, 472, 193], ["COCINA", 472, 235, 248, 193], ["BALCÓN", 0, 428, 720, 72],
  ],
  "3-ambientes": [
    ["DORMITORIO", 0, 0, 270, 203], ["SUITE", 270, 0, 270, 203], ["BAÑO", 540, 0, 180, 101], ["BAÑO", 540, 101, 180, 102],
    ["ESTAR", 0, 203, 472, 225], ["COCINA", 472, 203, 248, 225], ["BALCÓN", 0, 428, 720, 72],
  ],
};

/** Plano esquemático de la unidad, según su tipología. */
export function UnitPlan({ unit, className }: { unit: Unit; className?: string }) {
  return (
    <svg viewBox="-14 -14 748 528" className={className} role="img" aria-label={`Esquema de la unidad ${unit.code}`}>
      <rect x="-9" y="-9" width="738" height="518" fill="#fff" stroke="#0c0c0c" strokeWidth="9" />
      {ROOMS[unit.typology].map(([name, x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill="#ececec" stroke="#0c0c0c" strokeWidth="2.5" />
          <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="central" fontSize="17" letterSpacing="1.5">
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}

function keyCells(cells: typeof FRONT, y: number, height: number) {
  const gap = 4;
  const total = cells.reduce((sum, c) => sum + c.size, 0);
  const usable = 224 - gap * (cells.length - 1);
  return cells.map((cell, i) => {
    const before = cells.slice(0, i).reduce((sum, c) => sum + c.size, 0);
    return { id: cell.id, x: 6 + (before / total) * usable + i * gap, y, width: (cell.size / total) * usable, height };
  });
}

const KEY_CELLS = [...keyCells(FRONT, 10, 56), ...keyCells(BACK, 80, 40)];

/** Plantita del piso con la unidad marcada. */
export function KeyPlan({ unit, className }: { unit: Unit; className?: string }) {
  return (
    <svg viewBox="0 0 236 130" className={className} role="img" aria-label={`Ubicación de la unidad ${unit.code} en el piso`}>
      <rect x="0.5" y="0.5" width="235" height="129" fill="#f7f7f7" stroke="#e6e6e6" />
      <rect x="6" y="69" width="224" height="8" fill="#e2e2e2" />
      {KEY_CELLS.map(({ id, ...rect }) => (
        <rect key={id} {...rect} fill={id === unit.cell ? "#d89090" : "#fff"} stroke={id === unit.cell ? "#000" : "#929292"} strokeWidth="0.75" />
      ))}
    </svg>
  );
}
