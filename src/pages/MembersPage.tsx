import ModulePage from "../components/ModulePage";

export default function MembersPage() {
  return (
    <ModulePage
      title="Anggota"
      description="Kelola data anggota tim kematian, peran, dan kontak untuk operasional harian."
      statistics={[
        { label: "Total Anggota", value: "24", trend: "Aktif" },
        { label: "Koordinator", value: "3", trend: "Tersedia" },
        { label: "Anggota Lapangan", value: "15", trend: "Siap bertugas" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Master data anggota tim
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Daftar anggota
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Anggota
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Peran</th>
                <th className="px-4 py-3">Kontak</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["1", "Ali", "Koordinator", "0812-3456-7890", "Aktif"],
                ["2", "Wati", "Sekretaris", "0812-1234-5678", "Aktif"],
                ["3", "Budi", "Anggota Lapangan", "0812-9876-5432", "Aktif"],
              ].map(([no, name, role, phone, status]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {name}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {role}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {phone}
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
