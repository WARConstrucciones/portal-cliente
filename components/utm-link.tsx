"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, type ComponentProps } from "react";
import { withUtm } from "@/lib/utm";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

function LinkWithUtm({ href, ...props }: Props) {
  return <Link href={withUtm(href, useSearchParams())} {...props} />;
}

/** Link interno que conserva los utm_* de la URL actual. */
export function UtmLink(props: Props) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <LinkWithUtm {...props} />
    </Suspense>
  );
}
