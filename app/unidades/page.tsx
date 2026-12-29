import type { Metadata } from "next";
import { Suspense } from "react";
import { UnitsBoard } from "@/components/units-board";

export const metadata: Metadata = { title: "Unidades" };
// Se arma por pedido para que el HTML ya salga con el filtro de la URL aplicado.
export const dynamic = "force-dynamic";

export default function UnitsPage() {
  return (
    <Suspense>
      <UnitsBoard />
    </Suspense>
  );
}
