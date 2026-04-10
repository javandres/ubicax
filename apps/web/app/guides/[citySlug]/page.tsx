import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CityGuideShell } from "@/components/guide/CityGuideShell";
import {
  fetchCityBySlug,
  fetchGuideItems,
} from "@/lib/directory-api";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ citySlug: string }>;
  searchParams: Promise<{ countryCode?: string; view?: string }>;
};

function normalizeView(raw: string | undefined): "map" | "info" {
  return raw === "map" ? "map" : "info";
}

export async function generateMetadata({ params, searchParams }: Props) {
  const { citySlug } = await params;
  const sp = await searchParams;
  const countryCode = (sp.countryCode ?? "ES").toUpperCase();
  try {
    const city = await fetchCityBySlug(countryCode, citySlug);
    return buildPageMetadata({
      title: `UBICA — Guía de ${city.name}`,
      description:
        city.summary ??
        `Guía local de ${city.name} (${city.countryName}) en UBICA: mapa, listas y búsqueda.`,
      path: `/guides/${citySlug}?countryCode=${countryCode}`,
    });
  } catch {
    return buildPageMetadata({
      title: "UBICA — Guía de ciudad",
      description: "Guía local UBICA.",
      path: `/guides/${citySlug}`,
    });
  }
}

function ShellFallback() {
  return (
    <div className="theme-dark flex min-h-dvh items-center justify-center bg-[#0c0c1d]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#4da6ff]/20 border-t-[#4da6ff]" />
        <p className="text-[14px] text-[#8e8e9a]">Cargando guía…</p>
      </div>
    </div>
  );
}

export default async function GuidePage({ params, searchParams }: Props) {
  const { citySlug } = await params;
  const sp = await searchParams;
  const countryCode = (sp.countryCode ?? "ES").toUpperCase();
  const view = normalizeView(sp.view);

  let city: Awaited<ReturnType<typeof fetchCityBySlug>>;
  let items: Awaited<ReturnType<typeof fetchGuideItems>>["items"];
  try {
    city = await fetchCityBySlug(countryCode, citySlug);
    const bundle = await fetchGuideItems(city.id);
    items = bundle.items;
  } catch {
    notFound();
  }

  return (
    <Suspense fallback={<ShellFallback />}>
      <CityGuideShell city={city} items={items} view={view} />
    </Suspense>
  );
}
