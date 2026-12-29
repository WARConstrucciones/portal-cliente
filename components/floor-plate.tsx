import type { CellId, Unit } from "@/lib/data";
import { cn } from "@/lib/utils";

type Cell = { id: CellId; label: string; size: number };

export const FRONT: Cell[] = [
  { id: "F1", label: "1 amb", size: 50 },
  { id: "F2", label: "2 amb", size: 68 },
  { id: "F3", label: "3 amb", size: 86 },
  { id: "F4", label: "1 amb", size: 44 },
];
export const BACK: Cell[] = [
  { id: "C1", label: "1 amb", size: 58 },
  { id: "C2", label: "2 amb", size: 82 },
  { id: "C3", label: "3 amb", size: 112 },
];

function Row({ cells, unit, className }: { cells: Cell[]; unit?: Unit; className: string }) {
  return (
    <div className={cn("flex min-h-0 gap-1", className)}>
      {cells.map((cell) => {
        const active = cell.id === unit?.cell;
        return (
          <div
            key={cell.id}
            data-active={active || undefined}
            style={{ flexGrow: cell.size, flexBasis: 0 }}
            className={cn(
              "grid place-items-center rounded-md border text-[0.6875rem] transition-colors max-lg:text-sm",
              active ? "border-brand bg-brand font-semibold text-ink" : "border-gray-3 bg-white text-gray-1",
            )}
          >
            {active ? unit!.code : cell.label}
          </div>
        );
      })}
    </div>
  );
}

/** Planta esquemática (no es la planta real de cada piso). Ocupa todo el alto que le den. */
export function FloorPlate({ unit, className }: { unit?: Unit; className?: string }) {
  return (
    <div
      role="img"
      aria-label={unit ? `Planta esquemática con la unidad ${unit.code} marcada, al ${unit.facing.toLowerCase()}` : "Planta esquemática"}
      className={cn("flex flex-col gap-1 rounded-xl bg-gray-4 p-1.5 text-[0.625rem] text-gray-1 max-lg:text-xs", className)}
    >
      <p className="px-1.5 py-0.5">Calle Gallo · frente</p>
      <Row cells={FRONT} unit={unit} className="flex-[4]" />
      <p className="rounded-md border border-gray-3 px-1.5 py-1">Palier y ascensores</p>
      <Row cells={BACK} unit={unit} className="flex-[3]" />
      <p className="px-1.5 py-0.5">Contrafrente · pulmón de manzana</p>
    </div>
  );
}
