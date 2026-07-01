import ModulePage from "../components/ModulePage";

export default function ResidentsPage() {
  return (
    <ModulePage
      title="Warga"
      description="Kelola data warga yang terkait dengan kasus kematian dan penugasan tim di lingkungan RT/RW."
      statistics={[
        { label: "Total Warga", value: "1.234", trend: "Data lengkap" },
        { label: "KK Terdaftar", value: "420", trend: "Terbaru" },
        { label: "Warga Lansia", value: "87", trend: "Perlu perhatian" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Master data warga
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Data kependudukan
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Warga
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">NIK</th>
                <th className="px-4 py-3">Alamat</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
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
              ].map(([no, name, nik, address, status]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {name}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {nik}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {address}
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
