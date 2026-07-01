import {
  LayoutDashboard,
  Users,
  FileText,
  CalendarDays,
  ClipboardList,
  Box,
  CreditCard,
  Gift,
  Mail,
  Bell,
  Settings,
  ShieldCheck,
  Archive,
  ListChecks,
  X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { title: "Dashboard", path: "/", icon: LayoutDashboard },
  { title: "Kasus Kematian", path: "/death-cases", icon: ListChecks },
  { title: "Penugasan", path: "/assignments", icon: Users },
  { title: "Checklist SOP", path: "/sop-checklist", icon: ClipboardList },
  { title: "Jadwal", path: "/schedule", icon: CalendarDays },
  { title: "Anggota", path: "/members", icon: Users },
  { title: "Warga", path: "/residents", icon: ShieldCheck },
  { title: "Inventaris", path: "/inventory", icon: Box },
  { title: "Keuangan", path: "/finance", icon: CreditCard },
  { title: "Santunan", path: "/compensation", icon: Gift },
  { title: "Surat", path: "/letters", icon: FileText },
  { title: "Pengumuman", path: "/announcements", icon: Mail },
  { title: "Dokumentasi", path: "/documentation", icon: Archive },
  { title: "Laporan", path: "/reports", icon: FileText },
  { title: "User Management", path: "/users", icon: Users },
  { title: "Pengaturan", path: "/settings", icon: Settings },
  { title: "Notifikasi", path: "/notifications", icon: Bell },
];

export default function Sidebar({
  open,
  mobileOpen,
  onClose,
}: {
  open: boolean;
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const location = useLocation();

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-full flex-col border-r border-slate-200 bg-white p-5 transition-all duration-300 dark:border-slate-800 dark:bg-slate-950 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } lg:static lg:translate-x-0 ${open ? "lg:w-72" : "lg:w-20"}`}>
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-sky-500 text-white grid place-items-center font-bold">
              K
            </div>
            {open && (
              <div>
                <h1 className="text-xl font-semibold">Tim Kematian</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Admin Dashboard
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 lg:hidden"
            onClick={onClose}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const active = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-sky-100 text-sky-700 dark:bg-slate-800 dark:text-sky-300"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}>
                <Icon className="h-5 w-5" />
                {open && item.title}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
