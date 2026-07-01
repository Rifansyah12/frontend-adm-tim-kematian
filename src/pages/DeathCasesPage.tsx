import ModulePage from "../components/ModulePage";

export default function DeathCasesPage() {
  return (
    <ModulePage
      title="Kasus Kematian"
      description="Kelola data kasus kematian, unggah dokumen, dan pantau lifecycle dari proses sampai selesai."
      statistics={[
        { label: "Kasus Baru", value: "8", trend: "Pending approval" },
        { label: "Dalam Proses", value: "12", trend: "Sedang ditangani" },
        { label: "Selesai", value: "108", trend: "Riwayat lengkap" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Data tabel kasus kematian
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Sampel data kasus
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Kasus
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nomor Kasus</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["1", "KMT-001", "Budi Santoso", "2026-06-30", "Baru"],
                ["2", "KMT-002", "Ani Susanto", "2026-06-29", "Diproses"],
                ["3", "KMT-003", "Rini Wulandari", "2026-06-28", "Pemakaman"],
              ].map(([no, caseId, name, date, status]) => (
                <tr key={caseId}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {caseId}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {name}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {date}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {status}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    View / Edit / Del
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
