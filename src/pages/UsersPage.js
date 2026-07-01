import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModulePage from "../components/ModulePage";
export default function UsersPage() {
    return (_jsx(ModulePage, { title: "User Management", description: "Kelola akun pengguna, role, dan permission untuk sistem administrasi tim kematian.", statistics: [
            { label: "Total User", value: "12", trend: "2 role baru" },
            { label: "Role Aktif", value: "5", trend: "Role granular" },
            { label: "Last Login", value: "1 jam lalu", trend: "Monitor keamanan" },
        ], children: _jsxs("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: [_jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: "Akun pengguna dan role" }), _jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-100", children: "Daftar user" })] }), _jsx("button", { className: "rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600", children: "Tambah User" })] }), _jsx("div", { className: "mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800", children: _jsxs("table", { className: "min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800", children: [_jsx("thead", { className: "bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300", children: _jsxs("tr", { children: [_jsx("th", { className: "px-4 py-3", children: "No" }), _jsx("th", { className: "px-4 py-3", children: "Nama" }), _jsx("th", { className: "px-4 py-3", children: "Email" }), _jsx("th", { className: "px-4 py-3", children: "Role" }), _jsx("th", { className: "px-4 py-3", children: "Status" })] }) }), _jsx("tbody", { className: "divide-y divide-slate-200 dark:divide-slate-800", children: [
                                    ["1", "Admin", "admin@example.com", "Super Admin", "Aktif"],
                                    ["2", "Koordinator", "koor@example.com", "Ketua Tim", "Aktif"],
                                    [
                                        "3",
                                        "Sekretaris",
                                        "sekretaris@example.com",
                                        "Sekretaris",
                                        "Aktif",
                                    ],
                                ].map(([no, name, email, role, status]) => (_jsxs("tr", { children: [_jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: no }), _jsx("td", { className: "px-4 py-3 font-medium text-slate-900 dark:text-slate-100", children: name }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: email }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: role }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: status })] }, no))) })] }) })] }) }));
}
