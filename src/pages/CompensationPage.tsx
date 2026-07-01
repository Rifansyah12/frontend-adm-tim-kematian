import ModulePage from "../components/ModulePage";

export default function CompensationPage() {
  return (
    <ModulePage
      title="Santunan"
      description="Catat bantuan santunan per kasus dengan bukti foto dan status pencairan."
      statistics={[
        { label: "Total Santunan", value: "24", trend: "+4 pengajuan" },
        { label: "Sudah Cair", value: "18", trend: "85%" },
        { label: "Menunggu", value: "6", trend: "Proses verifikasi" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Data santunan kasus
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Pengajuan terbaru
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Santunan
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Kasus</th>
                <th className="px-4 py-3">Penerima</th>
                <th className="px-4 py-3">Jumlah</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["1", "KMT-001", "Budi", "Rp 1.000.000", "Cair"],
                ["2", "KMT-002", "Ani", "Rp 1.500.000", "Menunggu"],
                ["3", "KMT-003", "Siti", "Rp 700.000", "Cair"],
              ].map(([no, caseId, recipient, amount, status]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {caseId}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {recipient}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {amount}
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
