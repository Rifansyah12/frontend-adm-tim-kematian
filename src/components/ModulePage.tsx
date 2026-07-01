import { ReactNode } from "react";

export type ModulePageProps = {
  title: string;
  description: string;
  statistics?: Array<{ label: string; value: string; trend?: string }>;
  children?: ReactNode;
};

export default function ModulePage({
  title,
  description,
  statistics,
  children,
}: ModulePageProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
              Modul
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {title}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {description}
            </p>
          </div>
        </div>
      </section>

      {statistics && (
        <section className="grid gap-4 sm:grid-cols-3">
          {statistics.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
              <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">
                {stat.value}
              </p>
              {stat.trend && (
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {stat.trend}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      <section className="space-y-6">{children}</section>
    </div>
  );
}
