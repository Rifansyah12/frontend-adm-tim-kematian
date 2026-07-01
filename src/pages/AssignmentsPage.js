import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModulePage from "../components/ModulePage";
export default function AssignmentsPage() {
    return (_jsx(ModulePage, { title: "Penugasan", description: "Kelola penugasan anggota tim untuk menangani setiap kasus kematian dengan jadwal dan status tugas.", statistics: [
            { label: "Tugas Aktif", value: "14", trend: "Menunggu update" },
            { label: "Tugas Selesai", value: "82", trend: "Realisasi 74%" },
            { label: "Tugas Overdue", value: "3", trend: "Segera ditindaklanjuti" },
        ], children: _jsxs("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: [_jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: "Preview daftar penugasan" }), _jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-100", children: "Tugas terbaru" })] }), _jsx("button", { className: "rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600", children: "Tambah Penugasan" })] }), _jsx("div", { className: "mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800", children: _jsxs("table", { className: "min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800", children: [_jsx("thead", { className: "bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300", children: _jsxs("tr", { children: [_jsx("th", { className: "px-4 py-3", children: "No" }), _jsx("th", { className: "px-4 py-3", children: "Tugas" }), _jsx("th", { className: "px-4 py-3", children: "Anggota" }), _jsx("th", { className: "px-4 py-3", children: "Status" }), _jsx("th", { className: "px-4 py-3", children: "Jadwal" })] }) }), _jsx("tbody", { className: "divide-y divide-slate-200 dark:divide-slate-800", children: [
                                    [
                                        "1",
                                        "Survey lokasi pemakaman",
                                        "Ali",
                                        "Berlangsung",
                                        "2026-07-01",
                                    ],
                                    ["2", "Persiapan dokumentasi", "Wati", "Selesai", "2026-06-30"],
                                    ["3", "Koordinasi keluarga", "Budi", "Menunggu", "2026-07-02"],
                                ].map(([no, task, member, status, date]) => (_jsxs("tr", { children: [_jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: no }), _jsx("td", { className: "px-4 py-3 font-medium text-slate-900 dark:text-slate-100", children: task }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: member }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: status }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: date })] }, no))) })] }) })] }) }));
}
