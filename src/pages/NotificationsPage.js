import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModulePage from "../components/ModulePage";
export default function NotificationsPage() {
    return (_jsx(ModulePage, { title: "Notifikasi", description: "Kelola event notifikasi untuk kasus baru, kas menipis, dan penugasan penting.", statistics: [
            { label: "Notifikasi Baru", value: "5", trend: "Belum dibaca" },
            { label: "Notifikasi Terkirim", value: "92", trend: "Stabil" },
            { label: "Rule Aktif", value: "7", trend: "Event-driven" },
        ], children: _jsx("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: _jsx("div", { className: "space-y-4", children: [
                    ["Kasus baru masuk", "Notifikasi push saat kasus baru dibuat."],
                    [
                        "Kas kas menipis",
                        "Peringatan ketika saldo kas di bawah threshold.",
                    ],
                    [
                        "Checklist belum selesai",
                        "Reminder otomatis untuk item SOP tertunda.",
                    ],
                ].map(([title, description]) => (_jsxs("div", { className: "rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900", children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: title }), _jsx("p", { className: "mt-2 text-sm text-slate-600 dark:text-slate-300", children: description })] }, title))) }) }) }));
}
