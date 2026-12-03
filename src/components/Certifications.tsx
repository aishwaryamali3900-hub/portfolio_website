import {Award, CheckCircle2} from 'lucide-react';
import {ACHIEVEMENTS, CERTIFICATIONS} from '../data/portfolioData';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400 mb-2">
            Certifications &amp; Achievements
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Verified Learning &amp; Academic Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Certifications
            </h3>
            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1426] p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-900/60 flex items-center justify-center text-indigo-700 dark:text-indigo-400 shrink-0">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-indigo-700 dark:text-indigo-400">
                      {cert.issuer}
                    </p>
                    <p className="font-display text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                      {cert.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Achievements
            </h3>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1426] divide-y divide-slate-200 dark:divide-slate-800">
              {ACHIEVEMENTS.map((achievement, index) => (
                <div key={index} className="p-5 flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                      {achievement}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums shrink-0 mt-0.5">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
