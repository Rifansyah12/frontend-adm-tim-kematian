import ModulePage from "../components/ModulePage";

export default function SchedulePage() {
  return (
    <ModulePage
      title="Jadwal"
      description="Kelola agenda pemakaman, tahlilan, rapat, dan kerja bakti dalam kalender operasional."
      statistics={[
        { label: "Agenda Hari Ini", value: "4", trend: "2 rapat, 1 pemakaman" },
        { label: "Agenda Minggu Ini", value: "18", trend: "Stabil" },
        { label: "Agenda Bulan Ini", value: "72", trend: "Meningkat" },
      ]}>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Agenda dan jadwal kegiatan tim
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Kalender operasional
            </h2>
          </div>
          <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600">
            Tambah Agenda
          </button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            ["Pemakaman keluarga Siti", "2026-07-01", "16:30"],
            ["Rapat koordinasi", "2026-07-02", "09:00"],
            ["Tahlilan RW 07", "2026-07-02", "14:00"],
            ["Cek inventaris peralatan", "2026-07-03", "10:00"],
          ].map(([title, date, time]) => (
            <div
              key={title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {date} • {time}
              </p>
              <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ModulePage>
  );
}
