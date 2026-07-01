import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModulePage from "../components/ModulePage";
export default function DocumentationPage() {
    return (_jsx(ModulePage, { title: "Dokumentasi", description: "Kelola galeri foto, video, dan dokumen yang berkaitan dengan kegiatan tim kematian.", statistics: [
            { label: "Foto", value: "220", trend: "Upload terbaru" },
            { label: "Video", value: "14", trend: "Dokumentasi acara" },
            { label: "Dokumen", value: "52", trend: "Surat & bukti" },
        ], children: _jsxs("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950", children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: "Kategori dokumentasi" }), _jsx("div", { className: "mt-6 grid gap-4 sm:grid-cols-3", children: [
                        ["Foto", "220 item"],
                        ["Video", "14 item"],
                        ["Dokumen", "52 item"],
                    ].map(([title, subtitle]) => (_jsxs("div", { className: "rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900", children: [_jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: title }), _jsx("p", { className: "mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100", children: subtitle })] }, title))) })] }) }));
}
