import ModulePage from "../components/ModulePage";

export default function SOPChecklistPage() {
  return (
    <ModulePage
      title="Checklist SOP"
      description="Pantau checklist SOP digital per kasus agar semua langkah penanganan tercatat jelas."
      statistics={[
        { label: "Checklist Lengkap", value: "18", trend: "80% selesai" },
        { label: "Checklist Tertunda", value: "5", trend: "Perlu follow-up" },
        { label: "Checklist Baru", value: "7", trend: "Baru masuk" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Daftar item SOP per kasus
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Status checklist
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Checklist
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Checklist</th>
                <th className="px-4 py-3">Kasus</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Petugas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["1", "Verifikasi dokumen", "KMT-001", "Selesai", "Ali"],
                ["2", "Koordinasi keluarga", "KMT-002", "Berlangsung", "Wati"],
                ["3", "Persiapan pemakaman", "KMT-003", "Menunggu", "Budi"],
              ].map(([no, task, caseId, status, member]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {task}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {caseId}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {status}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {member}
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
