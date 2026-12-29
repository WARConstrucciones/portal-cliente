"use client";

import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import type { Unit } from "@/lib/data";
import { track } from "@/lib/tracking";
import { formatUsd } from "@/lib/utils";

/** El precio va cerrado para poder medir quién lo abre. */
export function PriceAccordion({ unit }: { unit: Unit }) {
  return (
    <Accordion.Root
      onValueChange={(value) => {
        if (value.length) track("view_price", { unidad: unit.code, tipologia: unit.typology, monto: unit.price });
      }}
      className="rounded-[1.75rem] border border-gray-4"
    >
      <Accordion.Item value="precio">
        <Accordion.Header>
          <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 rounded-[1.75rem] p-6 text-left md:p-8">
            <span>
              <span className="block text-2xl font-bold tracking-[-0.045em] md:text-3xl">Precio de lista</span>
              <span className="mt-1 block text-sm font-normal tracking-[-0.03em] text-gray-1 group-data-panel-open:hidden">
                Abrí para ver el valor en dólares.
              </span>
            </span>
            <ChevronDown className="size-5 shrink-0 transition-transform group-data-panel-open:rotate-180" aria-hidden />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] data-ending-style:h-0 data-starting-style:h-0">
          <div className="px-6 pb-6 md:px-8 md:pb-8">
            <p className="text-4xl font-bold tracking-[-0.045em] md:text-5xl">{formatUsd(unit.price)}</p>
            <p className="mt-2 text-sm text-gray-1">Lista en dólares. La cochera se cotiza aparte.</p>
          </div>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}
