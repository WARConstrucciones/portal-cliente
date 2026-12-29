"use client";

import { ArrowLeft, ArrowUpRight, Bath, Compass, Ruler } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { bathroomsLabel, isTypologyId, orientationLabel, totalArea, type TypologyId, type Unit } from "@/lib/data";
import { trackView } from "@/lib/tracking";
import { cn, formatUsd } from "@/lib/utils";
import { FloorPlate } from "./floor-plate";
import { buttonClass, Container, pillButtonClass } from "./ui";
import { applyFilters, emptyFilters, UnitFilters, type Filters } from "./unit-filters";
import { UnitGallery } from "./unit-gallery";
import { UtmLink } from "./utm-link";
import { VisitButton } from "./visit-button";

function UnitFacts({ unit, className }: { unit: Unit; className?: string }) {
  const row = "flex items-center gap-2";
  const icon = "size-3.5 shrink-0";
  return (
    <ul className={cn("space-y-1.5 text-xs text-gray-1", className)}>
      <li className={row}><Ruler className={icon} aria-hidden />{totalArea(unit)} m² totales</li>
      <li className={row}><Bath className={icon} aria-hidden />{bathroomsLabel(unit.bathrooms)}</li>
      <li className={row}><Compass className={icon} aria-hidden />{orientationLabel(unit)}</li>
    </ul>
  );
}

function UnitLink({ unit, className }: { unit: Unit; className?: string }) {
  return (
    <UtmLink href={`/unidad/${unit.id}`} className={pillButtonClass(className)} aria-label={`Ver unidad ${unit.code}`}>
      Ver unidad <ArrowUpRight className="size-3.5" aria-hidden />
    </UtmLink>
  );
}

function UnitCard({ unit, onActivate }: { unit: Unit; onActivate: () => void }) {
  return (
    <li
      onPointerEnter={onActivate}
      onFocus={onActivate}
      className="rounded-[1.75rem] border border-line bg-white p-3 transition-colors hover:border-gray-3"
    >
      <UnitGallery photos={unit.photos} name={`la unidad ${unit.code}`} />
      <div className="p-2 pt-4">
        <h2 className="text-2xl leading-none">Unidad {unit.code}</h2>
        <UnitFacts unit={unit} className="mt-3" />
        <div className="mt-5 flex items-center justify-between gap-2">
          <p className="text-lg font-bold whitespace-nowrap xl:text-xl">{formatUsd(unit.price)}</p>
          <UnitLink unit={unit} className="h-9 gap-1.5 px-3 text-xs" />
        </div>
      </div>
    </li>
  );
}

function Empty({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-line p-5 text-center lg:min-h-80">
      <p className="font-semibold">Ninguna unidad cumple con esos filtros.</p>
      <button type="button" onClick={onClear} className={buttonClass("outline")}>Limpiar filtros</button>
    </div>
  );
}

function MobileCarousel({ list, activeId, onActivate }: { list: Unit[]; activeId?: string; onActivate: (id: string) => void }) {
  const ref = useRef<HTMLUListElement>(null);
  const ids = list.map((u) => u.id).join();
  const latestActive = useRef(activeId);
  useEffect(() => { latestActive.current = activeId; }, [activeId]);

  // Al cambiar los filtros, dejar al frente la tarjeta marcada en la planta.
  useEffect(() => {
    const ul = ref.current;
    const card = ul?.children[Math.max(0, ids.split(",").indexOf(latestActive.current ?? ""))] as HTMLElement | undefined;
    if (ul && card) ul.scrollTo({ left: card.offsetLeft - (ul.clientWidth - card.offsetWidth) / 2, behavior: "instant" });
  }, [ids]);

  const onScroll = () => {
    const ul = ref.current;
    if (!ul || ul.clientWidth === 0) return;
    const center = ul.scrollLeft + ul.clientWidth / 2;
    const distance = (el: Element) => Math.abs((el as HTMLElement).offsetLeft + (el as HTMLElement).offsetWidth / 2 - center);
    const cards = [...ul.children];
    const nearest = cards.reduce((best, el, i) => (distance(el) < distance(cards[best]) ? i : best), 0);
    if (list[nearest] && list[nearest].id !== activeId) onActivate(list[nearest].id);
  };

  return (
    <ul ref={ref} onScroll={onScroll} className="no-scrollbar relative flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-[6%] py-1">
      {list.map((unit) => (
        <li
          key={unit.id}
          className={cn(
            "flex w-full shrink-0 snap-center gap-3 rounded-[1.5rem] border bg-white p-2.5 transition-opacity",
            unit.id === activeId ? "border-brand ring-1 ring-brand" : "border-line opacity-60",
          )}
        >
          <div className="flex min-w-0 flex-1 flex-col pl-1.5">
            <h2 className="text-lg leading-6">Unidad {unit.code}</h2>
            <UnitFacts unit={unit} className="mt-1 space-y-0.5" />
            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
              <p className="text-[0.9375rem] font-bold whitespace-nowrap">{formatUsd(unit.price)}</p>
              <UnitLink unit={unit} className="h-9 gap-1 px-2.5 text-xs" />
            </div>
          </div>
          <div className="relative w-[27%] shrink-0 overflow-hidden rounded-[1rem]">
            <Image src={unit.photos[0].src} alt={unit.photos[0].alt} fill sizes="30vw" className="object-cover" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function UnitsBoard() {
  const param = useSearchParams().get("tipologia");
  const typology = isTypologyId(param) ? param : null;
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [activeId, setActiveId] = useState<string>();

  const list = applyFilters(typology, filters);
  const active = list.find((u) => u.id === activeId) ?? list[0];

  useEffect(() => {
    if (typology) trackView("tipologia_vista", { tipologia: typology });
  }, [typology]);

  // El filtro de ambientes vive en la URL; Next sincroniza useSearchParams con replaceState.
  const setTypology = (value: TypologyId | null) => {
    const params = new URLSearchParams(window.location.search);
    if (value) params.set("tipologia", value);
    else params.delete("tipologia");
    const qs = params.toString();
    window.history.replaceState(null, "", window.location.pathname + (qs ? `?${qs}` : ""));
  };
  const clear = () => {
    setTypology(null);
    setFilters(emptyFilters);
  };

  const filterProps = { typology, onTypology: setTypology, filters, onFilters: setFilters };
  const back = (
    <UtmLink href="/edificio" className="inline-flex items-center gap-2 text-sm font-medium text-[#b35900] hover:underline">
      <ArrowLeft className="size-4 text-brand" aria-hidden /> Volver al edificio
    </UtmLink>
  );

  return (
    <>
      {/* Celular: filtros, planta y carrusel en una sola pantalla. */}
      <div className="flex h-[calc(100dvh-4rem)] min-h-[36rem] flex-col gap-2.5 overflow-hidden pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="flex items-baseline justify-between px-4">
          <h1 className="text-xl leading-7">Unidades</h1>
          {back}
        </div>
        <div className="px-4"><UnitFilters compact {...filterProps} /></div>
        <div className="min-h-0 flex-1 px-4"><FloorPlate unit={active} className="h-full" /></div>
        {list.length ? (
          <MobileCarousel list={list} activeId={active?.id} onActivate={setActiveId} />
        ) : (
          <div className="px-4"><Empty onClear={clear} /></div>
        )}
      </div>

      {/* Escritorio: filtros | tarjetas | planta. */}
      <Container className="hidden py-10 lg:block">
        {back}
        <div className="mt-4 mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm text-gray-1">Almagro · Gallo 716</p>
            <h1 className="mt-2 text-5xl leading-none">Unidades</h1>
          </div>
          <VisitButton origen="tipologia" />
        </div>
        <div className="grid grid-cols-[200px_minmax(0,1fr)_260px] items-start gap-6 xl:grid-cols-[210px_minmax(0,1fr)_300px]">
          <aside aria-label="Filtros" className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto pr-1 pb-2">
            <UnitFilters {...filterProps} />
          </aside>
          {list.length ? (
            <ul className="grid gap-4 xl:grid-cols-2">
              {list.map((unit) => <UnitCard key={unit.id} unit={unit} onActivate={() => setActiveId(unit.id)} />)}
            </ul>
          ) : (
            <Empty onClear={clear} />
          )}
          <aside aria-label="Planta" className="sticky top-20 rounded-[1.75rem] border border-line p-4">
            <h2 className="mb-3 text-sm font-semibold tracking-normal">Planta</h2>
            <FloorPlate unit={active} className="aspect-8/5" />
            <p className="mt-3 text-xs text-gray-1">{active ? `Unidad ${active.code}` : "Sin unidad marcada"}</p>
          </aside>
        </div>
      </Container>
    </>
  );
}
