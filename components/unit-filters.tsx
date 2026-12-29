"use client";

import { Slider } from "@base-ui/react/slider";
import { useId, useState } from "react";
import {
  areaRange, priceRange, totalArea, typologies, units,
  type Bathrooms, type Cardinal, type Facing, type TypologyId, type Unit,
} from "@/lib/data";
import { cn, formatNumber } from "@/lib/utils";

type Range = [number, number];

export type Filters = {
  area: Range;
  price: Range;
  bathrooms: Bathrooms[];
  facing: Facing[];
  cardinals: Cardinal[];
};

const AREA_LIMITS = areaRange(units);
const PRICE_LIMITS = priceRange(units);

export const emptyFilters: Filters = {
  area: AREA_LIMITS, price: PRICE_LIMITS, bathrooms: [], facing: [], cardinals: [],
};

const inRange = (value: number, [min, max]: Range) => value >= min && value <= max;
const allows = <T,>(chosen: T[], value: T) => chosen.length === 0 || chosen.includes(value);

export function applyFilters(typology: TypologyId | null, f: Filters): Unit[] {
  return units.filter(
    (u) =>
      (!typology || u.typology === typology) &&
      inRange(totalArea(u), f.area) &&
      inRange(u.price, f.price) &&
      allows(f.bathrooms, u.bathrooms) &&
      allows(f.facing, u.facing) &&
      // Noreste cuenta como Norte y como Este.
      (f.cardinals.length === 0 || u.cardinals.some((c) => f.cardinals.includes(c))),
  );
}

type Option<T> = { value: T; label: string; name?: string };

const BATHROOMS: Option<Bathrooms>[] = [
  { value: "1", label: "1" }, { value: "1+T", label: "1 + Toilette" }, { value: "2", label: "2" },
];
const FACING: Option<Facing>[] = (["Frente", "Interno", "Contrafrente"] as const).map((v) => ({ value: v, label: v }));
const CARDINALS: Option<Cardinal>[] = (["Norte", "Sur", "Este", "Oeste"] as const).map((v) => ({ value: v, label: v }));
const CARDINALS_SHORT = CARDINALS.map((o) => ({ ...o, label: o.value[0], name: o.value }));
const ROOMS: Option<TypologyId>[] = typologies.map((t) => ({ value: t.id, label: String(t.rooms), name: t.phrase }));

function Group({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className={cn("min-w-0", className)}>
      <p id={id} className="mb-1.5 text-xs font-semibold lg:mb-2 lg:text-sm">{label}</p>
      {children}
    </div>
  );
}

function Pills<T extends string>({ options, selected, onToggle }: {
  options: Option<T>[];
  selected: T[];
  onToggle: (value: T) => void;
}) {
  return (
    <div className="flex gap-1 lg:flex-wrap lg:gap-1.5">
      {options.map(({ value, label, name }) => {
        const active = selected.includes(value);
        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            aria-label={name}
            onClick={() => onToggle(value)}
            className={cn(
              "h-9 min-w-9 rounded-full border px-2.5 text-[0.8125rem] whitespace-nowrap transition-colors max-lg:min-w-7 max-lg:flex-auto max-lg:px-1.5 max-lg:text-xs",
              active ? "border-brand bg-brand font-medium" : "border-gray-3 bg-white hover:border-ink",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

function NumberBox({ label, value, min, max, onCommit }: {
  label: string; value: number; min: number; max: number; onCommit: (value: number) => void;
}) {
  // Mientras se escribe se muestra el texto tal cual; la perilla se mueve apenas el número es válido.
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <input
      type="text"
      inputMode="numeric"
      aria-label={label}
      value={draft ?? formatNumber(value)}
      onFocus={(e) => e.target.select()}
      onChange={(e) => {
        setDraft(e.target.value);
        const digits = e.target.value.replace(/\D/g, "");
        const n = Number(digits);
        if (digits && n >= min && n <= max) onCommit(n);
      }}
      onBlur={() => {
        const digits = draft?.replace(/\D/g, "");
        if (digits) onCommit(Math.min(max, Math.max(min, Number(digits))));
        setDraft(null);
      }}
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      className="h-8 w-full min-w-0 rounded-md border border-gray-3 px-1 text-center text-base lg:h-9 lg:text-[0.8125rem]"
    />
  );
}

function RangeFilter({ name, limits, step, value, onChange }: {
  name: string; limits: Range; step: number; value: Range; onChange: (value: Range) => void;
}) {
  const [min, max] = value;
  const thumb =
    "size-5 rounded-full border-2 border-brand bg-white shadow-sm outline-offset-2 has-focus-visible:outline-2 has-focus-visible:outline-ink";
  return (
    <div>
      <Slider.Root
        value={value} min={limits[0]} max={limits[1]} step={step}
        onValueChange={(v) => onChange([v[0], v[1]] as Range)}
      >
        <Slider.Control className="flex h-7 touch-none items-center px-2.5 select-none">
          <Slider.Track className="h-1 w-full rounded-full bg-gray-4">
            <Slider.Indicator className="rounded-full bg-brand" />
            <Slider.Thumb index={0} aria-label={`${name}: mínimo`} className={thumb} />
            <Slider.Thumb index={1} aria-label={`${name}: máximo`} className={thumb} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-1">
        <NumberBox label={`${name}, mínimo`} value={min} min={limits[0]} max={max} onCommit={(n) => onChange([n, max])} />
        a
        <NumberBox label={`${name}, máximo`} value={max} min={min} max={limits[1]} onCommit={(n) => onChange([min, n])} />
      </div>
    </div>
  );
}

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

export function UnitFilters({ compact, typology, onTypology, filters, onFilters }: {
  compact?: boolean;
  typology: TypologyId | null;
  onTypology: (value: TypologyId | null) => void;
  filters: Filters;
  onFilters: (value: Filters) => void;
}) {
  const set = (patch: Partial<Filters>) => onFilters({ ...filters, ...patch });

  const rooms = (
    <Group label="Ambientes">
      <Pills options={ROOMS} selected={typology ? [typology] : []} onToggle={(v) => onTypology(v === typology ? null : v)} />
    </Group>
  );
  const area = (
    <Group label="Metros">
      <RangeFilter name="Metros" limits={AREA_LIMITS} step={1} value={filters.area} onChange={(v) => set({ area: v })} />
    </Group>
  );
  const price = (
    <Group label={compact ? "Precio (USD)" : "Precio"}>
      <RangeFilter name="Precio en dólares" limits={PRICE_LIMITS} step={500} value={filters.price} onChange={(v) => set({ price: v })} />
    </Group>
  );
  const bathrooms = (
    <Group label="Baños">
      <Pills options={BATHROOMS} selected={filters.bathrooms} onToggle={(v) => set({ bathrooms: toggle(filters.bathrooms, v) })} />
    </Group>
  );
  const facing = (
    <Group label={compact ? "Edificio" : "Orientación Edificio"}>
      <Pills options={FACING} selected={filters.facing} onToggle={(v) => set({ facing: toggle(filters.facing, v) })} />
    </Group>
  );
  const cardinals = (
    <Group label={compact ? "Orientación" : "Orientación Geo"}>
      <Pills
        options={compact ? CARDINALS_SHORT : CARDINALS}
        selected={filters.cardinals}
        onToggle={(v) => set({ cardinals: toggle(filters.cardinals, v) })}
      />
    </Group>
  );

  if (compact) {
    return (
      <div className="space-y-2">
        <div className="grid grid-cols-2 gap-3">{rooms}{bathrooms}</div>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">{facing}{cardinals}</div>
        <div className="grid grid-cols-[2fr_3fr] gap-5">{area}{price}</div>
      </div>
    );
  }
  return <div className="space-y-5">{rooms}{area}{price}{bathrooms}{facing}{cardinals}</div>;
}
