import ModulePage from "../components/ModulePage";

export default function FinancePage() {
  return (
    <ModulePage
      title="Keuangan"
      description="Kelola kas masuk dan keluar, kategori transaksi, dan saldo real-time untuk operasional tim."
      statistics={[
        { label: "Saldo Kas", value: "Rp 9.450.000", trend: "+8%" },
        { label: "Pemasukan", value: "Rp 16.000.000", trend: "+10%" },
        { label: "Pengeluaran", value: "Rp 6.550.000", trend: "-3%" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Ringkasan transaksi kas
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Transaksi terbaru
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Transaksi
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3">Nominal</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["1", "Pemasukan", "Rp 5.000.000", "Donasi", "2026-07-01"],
                [
                  "2",
                  "Pengeluaran",
                  "Rp 1.250.000",
                  "Biaya tahlilan",
                  "2026-06-30",
                ],
                [
                  "3",
                  "Pengeluaran",
                  "Rp 850.000",
                  "Transportasi",
                  "2026-06-29",
                ],
              ].map(([no, type, amount, category, date]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {type}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {amount}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {category}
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
