import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-brand text-ink hover:bg-[#ffa94f]",
  light: "bg-[#ececea] text-ink hover:bg-white",
  outline: "border border-gray-3 bg-white text-ink hover:border-ink",
};

/** Botón rectangular (header, portada, ficha). */
export const buttonClass = (variant: keyof typeof variants, className?: string) =>
  cn(
    "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium whitespace-nowrap transition-colors",
    variants[variant],
    className,
  );

/** Botón cápsula con flecha (tarjetas). */
export const pillButtonClass = (className?: string) =>
  cn(
    "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-medium whitespace-nowrap text-ink shadow-sm transition-colors hover:bg-[#ffa94f]",
    className,
  );

export const Container = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div className={cn("mx-auto w-full max-w-[1192px] px-5", className)} {...props} />
);
