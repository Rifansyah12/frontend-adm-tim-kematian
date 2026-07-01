import { ArrowUpRight, Users, Database } from "lucide-react";

function HomePage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-3">
        <Card
          title="Penduduk"
          value="1.234"
          icon={<Users className="h-5 w-5" />}
        />
        <Card
          title="Kasus Kematian"
          value="23"
          icon={<ArrowUpRight className="h-5 w-5" />}
        />
        <Card
          title="Data Tabel"
          value="12"
          icon={<Database className="h-5 w-5" />}
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
          <h3 className="text-lg font-semibold">Statistik Kasus</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Data ringkas untuk membantu monitoring.
          </p>

          <div className="mt-8 rounded-3xl bg-slate-50 p-6 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Bulan ini
              </span>
              <span className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                12
              </span>
            </div>
            <div className="mt-6 h-40 rounded-3xl bg-gradient-to-r from-sky-500 to-blue-500 p-4 text-white">
              <p className="text-sm opacity-80">Grafik placeholder</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
          <h3 className="text-lg font-semibold">Pengumuman</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Sistem siap digunakan untuk mencatat kasus kematian RW.
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li>✔ Data warga</li>
            <li>✔ Record kasus</li>
            <li>✔ Statistik dan laporan</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function Card({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">
            {value}
          </p>
        </div>
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-100">
          {icon}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
