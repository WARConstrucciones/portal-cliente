import { redirect } from "next/navigation";
import { toParams, withUtm } from "@/lib/utm";

export default async function Home({ searchParams }: PageProps<"/">) {
  redirect(withUtm("/edificio", toParams(await searchParams)));
}
