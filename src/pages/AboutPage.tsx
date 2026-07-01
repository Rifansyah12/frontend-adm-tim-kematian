function AboutPage() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-lg font-semibold">Tentang Aplikasi</h3>
      <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
        Aplikasi ini dibuat untuk manajemen kasus kematian RT/RW dengan tampilan
        dashboard sederhana.
      </p>
      <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
        <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
          <p className="font-medium">React + Vite</p>
          <p>Antarmuka pengguna responsif dan cepat.</p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
          <p className="font-medium">Tailwind CSS</p>
          <p>Styling utilitas yang ringkas dan konsisten.</p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
