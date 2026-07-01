import ModulePage from "../components/ModulePage";

export default function AnnouncementsPage() {
  return (
    <ModulePage
      title="Pengumuman"
      description="Buat dan kelola pengumuman penting untuk tim dan warga terkait kegiatan kematian."
      statistics={[
        { label: "Pengumuman Aktif", value: "8", trend: "4 baru" },
        { label: "Pengumuman Terjadwal", value: "5", trend: "Mingguan" },
        { label: "Pengumuman Arsip", value: "26", trend: "Tersimpan" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Pengumuman tim dan acara
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Daftar pengumuman
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Pengumuman
          </button>
        </div>
        <div className="mt-6 space-y-4">
          {[
            [
              "Pengumuman Tahlilan RW 07",
              "2026-07-02",
              "Pengingat kepada warga peserta tahlilan.",
            ],
            [
              "Rapat Koordinator",
              "2026-07-02",
              "Rapat koordinasi penanganan kasus baru.",
            ],
          ].map(([title, date, description]) => (
            <div
              key={title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {date}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ModulePage>
  );
}
