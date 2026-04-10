import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { CountryCityNav } from "@/components/directory/CountryCityNav";
import { buildPageMetadata } from "@/lib/seo";
import "./globals.css";

const display = Inter({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "UBICA — Directorio y guías locales",
    description:
      "Explora ciudades y guías con el catálogo UBICA: mapa, listas y descubrimiento local.",
    path: "/",
  }),
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f7",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${display.variable} ${bodyFont.variable} min-h-dvh bg-background text-foreground antialiased`}
      >
        <CountryCityNav />
        <main>{children}</main>
      </body>
    </html>
  );
}
