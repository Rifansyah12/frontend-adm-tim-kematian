import ModulePage from "../components/ModulePage";

export default function ReportsPage() {
  return (
    <ModulePage
      title="Laporan"
      description="Generate laporan multi-modul dengan filter periode dan export PDF/Excel."
      statistics={[
        { label: "Laporan Hari Ini", value: "3", trend: "2 export" },
        { label: "Laporan Bulan Ini", value: "24", trend: "Filter lengkap" },
        { label: "Laporan Disimpan", value: "48", trend: "Riwayat" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Laporan multi-modul
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Ekspor laporan
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Buat Laporan
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nama Laporan</th>
                <th className="px-4 py-3">Periode</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["1", "Laporan Kas Bulanan", "Juni 2026", "Selesai", "Export"],
                ["2", "Laporan Kasus", "Juni 2026", "Dalam Proses", "Lihat"],
                ["3", "Laporan Inventaris", "Semester 1", "Selesai", "Export"],
              ].map(([no, title, period, status, action]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {title}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {period}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {status}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {action}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ModulePage>
  );
}
