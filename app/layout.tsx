import type { Metadata } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { SiteFooter, SiteHeader, MobileBar } from "@/components/site-chrome";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: { default: "Gallo 716, Almagro | WAR Construcciones", template: "%s | Gallo 716" },
  description: "Departamentos de 1, 2 y 3 ambientes en Gallo 716, Almagro. Entrega inmediata.",
  // Boceto: que no lo indexen los buscadores.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${inter.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col font-sans">
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <MobileBar />
        </Providers>
      </body>
    </html>
  );
}
