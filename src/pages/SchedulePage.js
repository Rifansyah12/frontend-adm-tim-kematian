import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModulePage from "../components/ModulePage";
export default function SchedulePage() {
    return (_jsx(ModulePage, { title: "Jadwal", description: "Kelola agenda pemakaman, tahlilan, rapat, dan kerja bakti dalam kalender operasional.", statistics: [
            { label: "Agenda Hari Ini", value: "4", trend: "2 rapat, 1 pemakaman" },
            { label: "Agenda Minggu Ini", value: "18", trend: "Stabil" },
            { label: "Agenda Bulan Ini", value: "72", trend: "Meningkat" },
        ], children: _jsxs("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: [_jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: "Agenda dan jadwal kegiatan tim" }), _jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-100", children: "Kalender operasional" })] }), _jsx("button", { className: "rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600", children: "Tambah Agenda" })] }), _jsx("div", { className: "mt-6 grid gap-4 sm:grid-cols-2", children: [
                        ["Pemakaman keluarga Siti", "2026-07-01", "16:30"],
                        ["Rapat koordinasi", "2026-07-02", "09:00"],
                        ["Tahlilan RW 07", "2026-07-02", "14:00"],
                        ["Cek inventaris peralatan", "2026-07-03", "10:00"],
                    ].map(([title, date, time]) => (_jsxs("div", { className: "rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900", children: [_jsxs("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: [date, " \u2022 ", time] }), _jsx("p", { className: "mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100", children: title })] }, title))) })] }) }));
}
