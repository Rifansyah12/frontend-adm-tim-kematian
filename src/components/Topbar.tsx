import { Bell, SunMoon, Search } from "lucide-react";

export default function Topbar({
  onToggleSidebar,
}: {
  onToggleSidebar: () => void;
}) {
  return (
    <header className="flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
          <span className="text-xl">≡</span>
        </button>
        <div className="relative hidden items-center rounded-2xl border border-slate-200 bg-slate-100 px-4 py-2 text-slate-500 dark:border-slate-800 dark:bg-slate-900 sm:flex">
          <Search className="mr-2 h-4 w-4" />
          <input
            type="search"
            placeholder="Cari modul atau data..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
          <SunMoon className="h-5 w-5" />
        </button>
        <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
          <Bell className="h-5 w-5" />
        </button>
        <div className="hidden items-center gap-3 rounded-3xl bg-slate-100 px-4 py-3 text-sm dark:bg-slate-900 sm:flex">
          <div className="h-10 w-10 rounded-2xl bg-sky-500 text-white grid place-items-center">
            A
          </div>
          <div>
            <p className="text-sm font-semibold">Admin</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Super Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
