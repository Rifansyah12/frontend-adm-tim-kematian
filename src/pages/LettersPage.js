import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModulePage from "../components/ModulePage";
export default function LettersPage() {
    return (_jsx(ModulePage, { title: "Surat", description: "Kelola surat dan template PDF untuk dukungan administrasi kasus kematian.", statistics: [
            { label: "Surat Dibuat", value: "42", trend: "+2 hari ini" },
            { label: "Surat Disetujui", value: "38", trend: "Proses cepat" },
            { label: "Surat Ditolak", value: "4", trend: "Diperbaiki" },
        ], children: _jsxs("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: [_jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: "Template surat dan generate otomatis" }), _jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-100", children: "Daftar surat" })] }), _jsx("button", { className: "rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600", children: "Buat Surat" })] }), _jsx("div", { className: "mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800", children: _jsxs("table", { className: "min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800", children: [_jsx("thead", { className: "bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300", children: _jsxs("tr", { children: [_jsx("th", { className: "px-4 py-3", children: "No" }), _jsx("th", { className: "px-4 py-3", children: "Jenis Surat" }), _jsx("th", { className: "px-4 py-3", children: "Kasus" }), _jsx("th", { className: "px-4 py-3", children: "Tanggal" }), _jsx("th", { className: "px-4 py-3", children: "Status" })] }) }), _jsx("tbody", { className: "divide-y divide-slate-200 dark:divide-slate-800", children: [
                                    ["1", "Surat Kematian", "KMT-001", "2026-07-01", "Selesai"],
                                    [
                                        "2",
                                        "Surat Permohonan Santunan",
                                        "KMT-002",
                                        "2026-06-30",
                                        "Menunggu",
                                    ],
                                    [
                                        "3",
                                        "Surat Undangan Tahlilan",
                                        "KMT-003",
                                        "2026-06-29",
                                        "Selesai",
                                    ],
                                ].map(([no, type, caseId, date, status]) => (_jsxs("tr", { children: [_jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: no }), _jsx("td", { className: "px-4 py-3 font-medium text-slate-900 dark:text-slate-100", children: type }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: caseId }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: date }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: status })] }, no))) })] }) })] }) }));
}
