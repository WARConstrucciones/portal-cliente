import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TrackView } from "@/components/track-view";
import { UnitView } from "@/components/unit-view";
import { getUnit, units } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => units.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/unidad/[id]">): Promise<Metadata> {
  const unit = getUnit((await params).id);
  return { title: unit ? `Unidad ${unit.code}` : "Unidad" };
}

export default async function UnitPage({ params }: PageProps<"/unidad/[id]">) {
  const unit = getUnit((await params).id);
  if (!unit) notFound();
  return (
    <>
      <TrackView event="unidad_vista" payload={{ unidad: unit.code, tipologia: unit.typology }} />
      <UnitView unit={unit} />
    </>
  );
}
