import {ABOUT_DETAILS} from '../data/portfolioData';

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400 mb-2">
              About Me
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance mb-5">
              Building strong engineering foundations in software and AI.
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-[65ch]">
              <p>{ABOUT_DETAILS.summary}</p>
              <p>{ABOUT_DETAILS.narrative}</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1426] divide-y divide-slate-200 dark:divide-slate-800">
              {ABOUT_DETAILS.highlights.map((item) => (
                <div key={item.label} className="px-5 py-4">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
