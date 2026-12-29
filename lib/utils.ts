import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const miles = new Intl.NumberFormat("es-AR", { useGrouping: "always" } as Intl.NumberFormatOptions);
export const formatNumber = (n: number) => miles.format(n);
export const formatUsd = (n: number) => `USD ${formatNumber(n)}`;
