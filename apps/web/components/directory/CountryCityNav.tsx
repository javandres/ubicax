"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function CountryCityNav() {
  const pathname = usePathname();
  const isGuide = pathname.startsWith("/guides/");

  if (isGuide) return null;

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-4 py-2.5 sm:px-6 glass shadow-sm">
      <Link
        href="/"
        className="flex items-center gap-2 font-display text-[17px] font-semibold tracking-tight text-foreground"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-accent text-xs font-bold text-white shadow-sm">
          U
        </span>
        UBICA
      </Link>
      <nav className="flex items-center gap-1" aria-label="Navegación principal">
        <NavPill href="/" active={pathname === "/"}>
          Inicio
        </NavPill>
        <NavPill href="/explore/ES" active={pathname.startsWith("/explore")}>
          Explorar
        </NavPill>
      </nav>
    </header>
  );
}

function NavPill({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-[36px] items-center rounded-full px-4 text-[13px] font-medium transition-all ${
        active
          ? "bg-foreground/8 text-foreground"
          : "text-muted hover:bg-foreground/5 hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}
