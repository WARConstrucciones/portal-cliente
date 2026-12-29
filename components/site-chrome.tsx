"use client";

import { usePathname } from "next/navigation";
import { building, company, getTypology, unitsOf } from "@/lib/data";
import { cn } from "@/lib/utils";
import { DownloadBrochure } from "./download-brochure";
import { useCurrentUnit } from "./providers";
import { Container } from "./ui";
import { UtmLink } from "./utm-link";
import { VisitButton } from "./visit-button";
import { WarMark } from "./war-mark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 glass-light">
      <Container className="flex h-16 items-center justify-between md:px-10">
        <UtmLink href="/edificio" className="flex items-center md:gap-[86px]" aria-label="Gallo 716, ir a la portada">
          <WarMark className="h-8 w-auto" />
          <span className="hidden leading-tight md:block">
            <span className="block text-sm font-bold uppercase">{building.name}</span>
            <span className="block text-xs text-gray-1">{building.neighborhood}</span>
          </span>
        </UtmLink>
        <div className="flex items-center gap-5">
          <DownloadBrochure className="inline-flex h-11 items-center gap-2 text-sm font-medium hover:underline" />
          <VisitButton origen="header" className="hidden h-[38px] px-4 md:inline-flex" />
        </div>
      </Container>
    </header>
  );
}

/** En /unidades no se muestra en celular, para darle lugar a la planta. */
export function MobileBar() {
  const pathname = usePathname();
  const unit = useCurrentUnit();
  if (pathname === "/unidades") return null;

  const title = unit ? `Unidad ${unit.code}` : building.name;
  const subtitle = unit
    ? `Quedan ${unitsOf(unit.typology).length} de ${getTypology(unit.typology).phrase}`
    : `${building.neighborhood} · entrega inmediata`;

  return (
    <div className="sticky bottom-0 z-40 flex items-center justify-between gap-4 border-t border-black/10 glass-light px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="min-w-0 leading-tight">
        <p className="truncate text-sm font-semibold">{title}</p>
        <p className="truncate text-xs text-gray-1">{subtitle}</p>
      </div>
      <VisitButton origen="barra" />
    </div>
  );
}

export function SiteFooter() {
  const pathname = usePathname();
  return (
    <footer className={cn("mt-12 border-t-4 border-brand", pathname === "/unidades" && "max-lg:hidden")}>
      <Container className="py-10">
        <WarMark className="mx-auto h-10 w-auto" />
        <div className="mt-12 space-y-2 text-sm text-gray-1">
          <p className="text-base font-bold text-ink">{company.name}</p>
          <p>Gallo 716, Almagro, CABA. Portal de cliente, boceto.</p>
          <p>
            <a href={`mailto:${company.email}`} className="hover:underline">{company.email}</a>
            {" · "}
            <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`} className="hover:underline">{company.phone}</a>
          </p>
          <p>{company.office}</p>
        </div>
      </Container>
    </footer>
  );
}
