import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModulePage from "../components/ModulePage";
export default function SettingsPage() {
    return (_jsx(ModulePage, { title: "Pengaturan", description: "Atur identitas tim, opsi sistem, dan preferensi dashboard untuk aplikasi admin.", statistics: [
            { label: "Setting Profil", value: "1", trend: "Terbaru" },
            { label: "Role Permission", value: "5", trend: "Granular" },
            {
                label: "Backup DB",
                value: "Terakhir 2 hari lalu",
                trend: "Otomatis",
            },
        ], children: _jsx("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: _jsx("div", { className: "grid gap-4 sm:grid-cols-2", children: [
                    ["Identitas Tim", "Nama, alamat, visi misi organisasi"],
                    ["Backup/Restore", "Kelola cadangan database dan restore data"],
                    ["Tema", "Atur mode gelap atau terang"],
                    ["Notifikasi", "Atur event notifikasi dan email"],
                ].map(([title, desc]) => (_jsxs("div", { className: "rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900", children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: title }), _jsx("p", { className: "mt-3 text-sm text-slate-600 dark:text-slate-300", children: desc })] }, title))) }) }) }));
}
