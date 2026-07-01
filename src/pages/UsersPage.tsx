import ModulePage from "../components/ModulePage";

export default function UsersPage() {
  return (
    <ModulePage
      title="User Management"
      description="Kelola akun pengguna, role, dan permission untuk sistem administrasi tim kematian."
      statistics={[
        { label: "Total User", value: "12", trend: "2 role baru" },
        { label: "Role Aktif", value: "5", trend: "Role granular" },
        { label: "Last Login", value: "1 jam lalu", trend: "Monitor keamanan" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Akun pengguna dan role
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Daftar user
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah User
          </button>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm dark:bg-slate-950 dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["1", "Admin", "admin@example.com", "Super Admin", "Aktif"],
                ["2", "Koordinator", "koor@example.com", "Ketua Tim", "Aktif"],
                [
                  "3",
                  "Sekretaris",
                  "sekretaris@example.com",
                  "Sekretaris",
                  "Aktif",
                ],
              ].map(([no, name, email, role, status]) => (
                <tr key={no}>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {no}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {name}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {email}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {role}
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
