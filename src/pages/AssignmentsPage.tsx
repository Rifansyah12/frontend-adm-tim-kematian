import ModulePage from "../components/ModulePage";

export default function AssignmentsPage() {
  return (
    <ModulePage
      title="Penugasan"
      description="Kelola penugasan anggota tim untuk menangani setiap kasus kematian dengan jadwal dan status tugas."
      statistics={[
        { label: "Tugas Aktif", value: "14", trend: "Menunggu update" },
        { label: "Tugas Selesai", value: "82", trend: "Realisasi 74%" },
        { label: "Tugas Overdue", value: "3", trend: "Segera ditindaklanjuti" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Preview daftar penugasan
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Tugas terbaru
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Penugasan
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Tugas</th>
                <th className="px-4 py-3">Anggota</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Jadwal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                [
                  "1",
                  "Survey lokasi pemakaman",
                  "Ali",
                  "Berlangsung",
                  "2026-07-01",
                ],
                ["2", "Persiapan dokumentasi", "Wati", "Selesai", "2026-06-30"],
                ["3", "Koordinasi keluarga", "Budi", "Menunggu", "2026-07-02"],
              ].map(([no, task, member, status, date]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {task}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {member}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {status}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {date}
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
