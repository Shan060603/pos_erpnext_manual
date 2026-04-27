import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#f8fbfa_0%,#f4f7fb_48%,#eef3f8_100%)] px-6 py-16">
      <div className="w-full max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_-32px_rgba(15,23,42,0.35)] sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-emerald-700">
          Mart POS
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
          Documentation UI
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          This project contains a documentation-style user manual page for Mart
          POS. Open the manual to view the full staff training guide.
        </p>
        <div className="mt-8">
          <Link
            href="/manual"
            className="inline-flex items-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Open Manual
          </Link>
        </div>
      </div>
    </main>
  );
}
