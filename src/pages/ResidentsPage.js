import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModulePage from "../components/ModulePage";
export default function ResidentsPage() {
    return (_jsx(ModulePage, { title: "Warga", description: "Kelola data warga yang terkait dengan kasus kematian dan penugasan tim di lingkungan RT/RW.", statistics: [
            { label: "Total Warga", value: "1.234", trend: "Data lengkap" },
            { label: "KK Terdaftar", value: "420", trend: "Terbaru" },
            { label: "Warga Lansia", value: "87", trend: "Perlu perhatian" },
        ], children: _jsxs("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: [_jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: "Master data warga" }), _jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-slate-100", children: "Data kependudukan" })] }), _jsx("button", { className: "rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600", children: "Tambah Warga" })] }), _jsx("div", { className: "mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800", children: _jsxs("table", { className: "min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800", children: [_jsx("thead", { className: "bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300", children: _jsxs("tr", { children: [_jsx("th", { className: "px-4 py-3", children: "No" }), _jsx("th", { className: "px-4 py-3", children: "Nama" }), _jsx("th", { className: "px-4 py-3", children: "NIK" }), _jsx("th", { className: "px-4 py-3", children: "Alamat" }), _jsx("th", { className: "px-4 py-3", children: "Status" })] }) }), _jsx("tbody", { className: "divide-y divide-slate-200 dark:divide-slate-800", children: [
                                    [
                                        "1",
                                        "Siti Aminah",
                                        "3201010203000001",
                                        "Jl. Melati No. 5",
                                        "Warga",
                                    ],
                                    [
                                        "2",
                                        "Hendra",
                                        "3201010203000002",
                                        "Jl. Anggrek No. 12",
                                        "Warga",
                                    ],
                                    ["3", "Yuni", "3201010203000003", "Jl. Mawar No. 20", "Warga"],
                                ].map(([no, name, nik, address, status]) => (_jsxs("tr", { children: [_jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: no }), _jsx("td", { className: "px-4 py-3 font-medium text-slate-900 dark:text-slate-100", children: name }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: nik }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: address }), _jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-300", children: status })] }, no))) })] }) })] }) }));
}
