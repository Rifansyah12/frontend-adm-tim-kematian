import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
export default function NotFoundPage() {
    return (_jsxs("div", { className: "rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: [_jsx("p", { className: "text-sm uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500", children: "404" }), _jsx("h1", { className: "mt-4 text-3xl font-semibold text-slate-900 dark:text-slate-100", children: "Halaman tidak ditemukan" }), _jsx("p", { className: "mt-3 text-sm text-slate-500 dark:text-slate-400", children: "Halaman yang kamu cari tidak tersedia atau telah dipindahkan." }), _jsx(Link, { to: "/", className: "mt-6 inline-flex rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600", children: "Kembali ke Dashboard" })] }));
}
