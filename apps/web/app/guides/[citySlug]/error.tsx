"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GuideError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="theme-dark flex min-h-dvh items-center justify-center bg-[#0c0c1d] px-6">
      <div className="max-w-sm text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-red-400">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path d="M12 8v5M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <h1 className="font-display text-xl font-semibold text-[#e8e8ee]">
          No pudimos cargar la guía
        </h1>
        <p className="mt-2 text-[14px] text-[#8e8e9a]">
          Comprueba que la API esté en marcha y que la URL incluya el país correcto.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#4da6ff] px-6 text-[15px] font-semibold text-white shadow-sm"
          >
            Reintentar
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white/[0.08] px-6 text-[15px] font-semibold text-[#e8e8ee]"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
