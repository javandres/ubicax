export default function GuideLoading() {
  return (
    <div className="theme-dark flex min-h-dvh items-center justify-center bg-[#0c0c1d]" aria-busy="true">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#4da6ff]/20 border-t-[#4da6ff]" />
        <p className="text-[14px] text-[#8e8e9a]">Cargando guía…</p>
      </div>
    </div>
  );
}
