import { UtmLink } from "@/components/utm-link";
import { buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-28">
      <h1 className="text-5xl md:text-6xl">No encontramos esta página</h1>
      <p className="text-gray-1">Puede que la unidad ya no esté en la lista o que el link esté cortado.</p>
      <UtmLink href="/unidades" className={buttonClass("primary")}>Ver unidades</UtmLink>
    </div>
  );
}
