import { notFound, redirect } from "next/navigation";
import { isTypologyId } from "@/lib/data";
import { toParams, withUtm } from "@/lib/utm";

/** Rutas viejas: todas llevan al listado único. */
export default async function OldTypologyPage({ params, searchParams }: PageProps<"/tipologia/[id]">) {
  const { id } = await params;
  if (!isTypologyId(id)) notFound();
  redirect(withUtm(`/unidades?tipologia=${id}`, toParams(await searchParams)));
}
