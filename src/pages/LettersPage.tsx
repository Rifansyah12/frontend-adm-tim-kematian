import ModulePage from "../components/ModulePage";

export default function LettersPage() {
  return (
    <ModulePage
      title="Surat"
      description="Kelola surat dan template PDF untuk dukungan administrasi kasus kematian."
      statistics={[
        { label: "Surat Dibuat", value: "42", trend: "+2 hari ini" },
        { label: "Surat Disetujui", value: "38", trend: "Proses cepat" },
        { label: "Surat Ditolak", value: "4", trend: "Diperbaiki" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Template surat dan generate otomatis
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Daftar surat
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Buat Surat
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Jenis Surat</th>
                <th className="px-4 py-3">Kasus</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["1", "Surat Kematian", "KMT-001", "2026-07-01", "Selesai"],
                [
                  "2",
                  "Surat Permohonan Santunan",
                  "KMT-002",
                  "2026-06-30",
                  "Menunggu",
                ],
                [
                  "3",
                  "Surat Undangan Tahlilan",
                  "KMT-003",
                  "2026-06-29",
                  "Selesai",
                ],
              ].map(([no, type, caseId, date, status]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {type}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {caseId}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {date}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {status}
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
