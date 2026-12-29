import Image from "next/image";

/** Isologo oficial, sin tocar colores ni proporciones. */
export function WarMark({ className, alt = "" }: { className?: string; alt?: string }) {
  return <Image src="/marca/isologo.svg" alt={alt} width={335} height={218} className={className} unoptimized />;
}
