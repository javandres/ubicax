import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchCitiesByCountry } from "@/lib/directory-api";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ countryCode: string }> };

export async function generateMetadata({ params }: Props) {
  const { countryCode } = await params;
  const code = countryCode.toUpperCase();
  return buildPageMetadata({
    title: `UBICA — Ciudades en ${code}`,
    description: `Listado de ciudades publicadas en ${code} en el directorio UBICA.`,
    path: `/explore/${code}`,
  });
}

export default async function ExploreCountryPage({ params }: Props) {
  const { countryCode } = await params;
  const code = countryCode.toUpperCase();

  let cities: Awaited<ReturnType<typeof fetchCitiesByCountry>> = [];
  try {
    cities = await fetchCitiesByCountry(code);
  } catch {
    notFound();
  }

  if (cities.length === 0) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-6 pt-16">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-foreground/[0.06]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-muted">
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Z"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
          <h1 className="font-display text-xl font-semibold text-foreground">
            Sin ciudades publicadas
          </h1>
          <p className="mt-2 text-[15px] text-muted">
            Todavía no hay ciudades activas para {code}.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-accent px-6 text-[15px] font-semibold text-white shadow-sm"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 pb-16 pt-24">
      <div className="mb-8 animate-slide-up">
        <p className="text-[13px] font-medium uppercase tracking-widest text-accent">
          {code}
        </p>
        <h1 className="mt-1 font-display text-[32px] font-bold tracking-tight text-foreground sm:text-[40px]">
          Elige una ciudad
        </h1>
        <p className="mt-2 max-w-lg text-[15px] text-muted">
          Selecciona una ciudad para explorar su guía con mapa, listas y
          búsqueda conversacional.
        </p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {cities.map((c, i) => (
          <li key={c.id} className="animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
            <Link
              href={`/guides/${c.slug}?countryCode=${encodeURIComponent(code)}`}
              className="group flex min-h-[88px] flex-col justify-center rounded-xl bg-card p-5 shadow-sm transition-all hover:shadow-md active:scale-[0.98]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-[17px] font-semibold text-foreground">
                  {c.name}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent"
                >
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              {c.summary ? (
                <p className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-muted">
                  {c.summary}
                </p>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
