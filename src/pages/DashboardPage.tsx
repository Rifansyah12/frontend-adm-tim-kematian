import ModulePage from "../components/ModulePage";
import {
  BarChart3,
  Clock3,
  Bell,
  FileText,
  Users,
  Wallet,
  Box,
} from "lucide-react";

function MetricCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between gap-4">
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

export default function DashboardPage() {
  return (
    <ModulePage
      title="Dashboard"
      description="Ringkasan real-time untuk kasus, keuangan, penugasan, dan operasional tim."
      statistics={[
        { label: "Total Kasus", value: "128", trend: "+12% dari minggu lalu" },
        { label: "Kasus Bulan Ini", value: "19", trend: "+5%" },
        { label: "Anggota Aktif", value: "24", trend: "Stabil" },
      ]}>
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Statistik Kematian
              </p>
              <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                19
              </p>
            </div>
            <BarChart3 className="h-6 w-6 text-sky-500" />
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Kasus baru dan tren proses penanganan.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Saldo Kas
              </p>
              <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                Rp 9.450.000
              </p>
            </div>
            <Wallet className="h-6 w-6 text-emerald-500" />
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Saldo terkini untuk operasional dan santunan.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Inventaris
              </p>
              <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                86 item
              </p>
            </div>
            <Box className="h-6 w-6 text-amber-500" />
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Monitoring ketersediaan dan kondisi barang.
          </p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Agenda Hari Ini
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li>• Rapat koordinator pukul 09:00</li>
            <li>• Tahlilan RW 07 pukul 14:00</li>
            <li>• Pemakaman keluarga Budi pukul 16:30</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Notifikasi
            </h2>
            <Bell className="h-5 w-5 text-slate-500" />
          </div>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li>• Kasus baru menunggu verifikasi</li>
            <li>• 2 tugas SOP belum selesai</li>
            <li>• Permintaan surat kematian masuk</li>
          </ul>
        </div>
      </div>
    </ModulePage>
  );
}
