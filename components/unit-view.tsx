import { ArrowLeft } from "lucide-react";
import { building, cardinalLabel, features, getTypology, totalArea, unitsOf, type Unit } from "@/lib/data";
import { BuildingMap, mapLink, NearbyList } from "./nearby";
import { KeyPlan, UnitPlan } from "./plans";
import { PriceAccordion } from "./price-accordion";
import { Container } from "./ui";
import { UnitMedia } from "./unit-media";
import { UtmLink } from "./utm-link";
import { VisitButton } from "./visit-button";
import { WarMark } from "./war-mark";

const m2 = (value: number) => (value ? `${value} m²` : "—");

function DataTable({ title, rows }: { title: string; rows: readonly (readonly [string, string])[] }) {
  return (
    <section>
      <h2 className="mb-5 text-3xl md:text-4xl">{title}</h2>
      <table className="w-full text-left text-sm">
        <tbody className="divide-y divide-gray-4 border-y border-gray-4">
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row" className="w-1/2 py-3.5 pr-4 font-semibold">{label}</th>
              <td className="py-3.5 text-gray-1">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function UnitView({ unit }: { unit: Unit }) {
  const typology = getTypology(unit.typology);
  const left = unitsOf(unit.typology).length;

  return (
    <Container className="pt-8 md:pt-11">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,748px)] lg:gap-8">
        <div>
          <UtmLink
            href={`/unidades?tipologia=${unit.typology}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#b35900] hover:underline"
          >
            <ArrowLeft className="size-4 text-brand" aria-hidden /> Volver a la planta
          </UtmLink>
          <h1 className="mt-7 text-5xl leading-[0.95] uppercase md:text-[3.5rem]">
            <span className="block">Piso {unit.floor}</span>
            <span className="block">Unidad {unit.code}</span>
          </h1>
          <p className="mt-10 text-sm font-semibold">Tipología:</p>
          <p className="mt-1.5">{typology.label}</p>
          <KeyPlan unit={unit} className="mt-8 w-60" />
          <p className="mt-8 font-semibold">Superficies:</p>
          <ul className="mt-2 space-y-1.5">
            <li>Cubierta: {m2(unit.covered)}</li>
            <li>Semicubierta: {m2(unit.semiCovered)}</li>
            <li>Descubierta: {m2(unit.uncovered)}</li>
            <li className="pt-1.5 font-bold">Total: {m2(totalArea(unit))}</li>
          </ul>
        </div>
        <figure>
          <WarMark className="mb-5 ml-auto h-9 w-auto" />
          <UnitPlan unit={unit} className="w-full" />
          <figcaption className="mt-2 px-3 text-sm text-gray-1">
            Esquema de la unidad {unit.code}. No reemplaza el plano municipal.
          </figcaption>
        </figure>
      </div>

      <div className="mt-12 flex items-center justify-between gap-4 rounded-xl border border-gray-3 px-4 py-3 text-sm">
        <div>
          <p className="font-semibold">Quedan {left} unidades de {typology.phrase}</p>
          <p className="mt-1 text-gray-1">La {unit.code} sigue en la lista de este brochure.</p>
        </div>
        <VisitButton origen="ficha" className="hidden md:inline-flex" />
      </div>

      <div className="mt-10"><UnitMedia unit={unit} /></div>

      <div className="mt-20 grid gap-14 lg:grid-cols-2">
        <DataTable
          title="Superficies"
          rows={[
            ["Cubiertos", m2(unit.covered)],
            ["Semicubiertos", m2(unit.semiCovered)],
            ["Descubiertos", m2(unit.uncovered)],
            ["Totales", m2(totalArea(unit))],
            ["Orientación", cardinalLabel(unit.cardinals)],
            ["Disposición", unit.facing],
          ]}
        />
        <DataTable title="Características" rows={features} />
      </div>

      <div className="mt-14"><PriceAccordion unit={unit} /></div>

      <section className="mt-20">
        <h2 className="text-3xl md:text-4xl">Ubicación</h2>
        <p className="mt-2 mb-6 text-sm text-gray-1">
          {building.address}{" "}
          <a href={mapLink} target="_blank" rel="noreferrer" className="font-medium text-ink underline">Abrir el mapa</a>
        </p>
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          <BuildingMap className="h-72 w-full rounded-[1.75rem] border border-gray-4 md:h-full" />
          <NearbyList />
        </div>
      </section>

      <section className="mt-20 mb-8 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[#f2f2f2] p-7 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="text-3xl md:text-4xl">Ver la unidad {unit.code}</h2>
          <p className="mt-2 text-sm text-gray-1">La visita es en el edificio, con el plano de esta unidad a mano.</p>
        </div>
        <VisitButton origen="cierre" />
      </section>
    </Container>
  );
}
