import type { Metadata } from "next";
import { BuildingView } from "@/components/building-view";
import { TrackView } from "@/components/track-view";
import { building } from "@/lib/data";

export const metadata: Metadata = { title: { absolute: "Gallo 716, Almagro | WAR Construcciones" } };

export default function BuildingPage() {
  return (
    <>
      <TrackView event="brochure_digital" payload={{ edificio: building.slug }} />
      <BuildingView />
    </>
  );
}
