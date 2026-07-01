import ModulePage from "../components/ModulePage";

export default function InventoryPage() {
  return (
    <ModulePage
      title="Inventaris"
      description="Kelola stok barang, peminjaman, dan kondisi inventaris tim kematian."
      statistics={[
        { label: "Total Item", value: "86", trend: "6 barang rusak" },
        { label: "Pinjam Aktif", value: "12", trend: "Dalam proses" },
        { label: "Kondisi Baik", value: "74", trend: "85%" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Inventaris dan kondisi barang
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Stok barang
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Barang
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nama Barang</th>
                <th className="px-4 py-3">Jumlah</th>
                <th className="px-4 py-3">Kondisi</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["1", "Tenda pemakaman", "6", "Baik", "Tersedia"],
                ["2", "Kursi lipat", "20", "Baik", "Tersedia"],
                ["3", "Speaker", "2", "Rusak ringan", "Perbaikan"],
              ].map(([no, name, qty, condition, status]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {name}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {qty}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {condition}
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
