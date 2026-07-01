import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModulePage from "../components/ModulePage";
export default function AnnouncementsPage() {
    return (_jsx(ModulePage, { title: "Pengumuman", description: "Buat dan kelola pengumuman penting untuk tim dan warga terkait kegiatan kematian.", statistics: [
            { label: "Pengumuman Aktif", value: "8", trend: "4 baru" },
            { label: "Pengumuman Terjadwal", value: "5", trend: "Mingguan" },
            { label: "Pengumuman Arsip", value: "26", trend: "Tersimpan" },
        ], children: _jsxs("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: [_jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: "Pengumuman tim dan acara" }), _jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-100", children: "Daftar pengumuman" })] }), _jsx("button", { className: "rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600", children: "Tambah Pengumuman" })] }), _jsx("div", { className: "mt-6 space-y-4", children: [
                        [
                            "Pengumuman Tahlilan RW 07",
                            "2026-07-02",
                            "Pengingat kepada warga peserta tahlilan.",
                        ],
                        [
                            "Rapat Koordinator",
                            "2026-07-02",
                            "Rapat koordinasi penanganan kasus baru.",
                        ],
                    ].map(([title, date, description]) => (_jsxs("div", { className: "rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900", children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: date }), _jsx("h3", { className: "mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100", children: title }), _jsx("p", { className: "mt-2 text-sm text-slate-600 dark:text-slate-300", children: description })] }, title))) })] }) }));
}
