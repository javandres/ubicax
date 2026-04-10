import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return buildPageMetadata({
    title: "UBICA — Explora ciudades y guías locales",
    description:
      "Plataforma UBICA: descubre ciudades publicadas, guías con mapa o vista informativa y búsqueda sobre el catálogo local.",
    path: "/",
  });
}

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* Hero with abstract map-like gradient */}
      <section className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#d1f0ff] via-[#e8f5e9] to-[#fef3c7] opacity-60" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-accent/[0.07] blur-[100px]" />
        <div className="pointer-events-none absolute -left-20 -top-20 h-[400px] w-[400px] rounded-full bg-[#34c759]/[0.06] blur-[80px]" />

        <div className="relative z-10 mx-auto max-w-2xl text-center animate-slide-up">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-[18px] bg-accent shadow-lg">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              className="text-white"
            >
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h1 className="font-display text-[40px] font-bold leading-[1.08] tracking-tight text-foreground sm:text-[56px]">
            Explora tu ciudad
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-muted sm:text-lg">
            Guías locales con mapa interactivo, listas curadas y búsqueda
            conversacional — todo desde el catálogo UBICA.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/explore/ES"
              className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-accent px-8 text-[15px] font-semibold text-white shadow-md transition hover:bg-accent-hover hover:shadow-lg active:scale-[0.98]"
            >
              Empezar a explorar
            </Link>
            <Link
              href="/guides/madrid?countryCode=ES"
              className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-foreground/[0.06] px-8 text-[15px] font-semibold text-foreground transition hover:bg-foreground/[0.1] active:scale-[0.98]"
            >
              Ver guía de Madrid
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-5xl px-6 pb-20">
        <div className="grid gap-5 sm:grid-cols-3">
          <FeatureCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
              </svg>
            }
            title="Mapa interactivo"
            description="Navega la ciudad en un mapa completo. Toca un pin para ver el detalle al instante."
          />
          <FeatureCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
              </svg>
            }
            title="Listas curadas"
            description="Negocios, eventos y áreas organizados en una vista tipo guía — legible y táctil."
          />
          <FeatureCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
            title="Búsqueda conversacional"
            description="Pregunta en lenguaje natural y obtén resultados del catálogo de esa ciudad."
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-xl bg-card p-6 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[12px] bg-accent-soft text-accent">
        {icon}
      </div>
      <h2 className="font-display text-base font-semibold text-foreground">
        {title}
      </h2>
      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
        {description}
      </p>
    </article>
  );
}
