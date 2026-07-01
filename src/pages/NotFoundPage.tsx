import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
      <p className="text-sm uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
        404
      </p>
      <h1 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-slate-100">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
        Halaman yang kamu cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600">
        Kembali ke Dashboard
      </Link>
    </div>
  );
}
