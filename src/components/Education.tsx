import {GraduationCap} from 'lucide-react';
import {EDUCATION_TIMELINE} from '../data/portfolioData';

export default function Education() {
  return (
    <section
      id="education"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400 mb-2">
            Education
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Academic Background
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800 space-y-6">
          {EDUCATION_TIMELINE.map((edu) => (
            <div key={edu.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-6 sm:-left-8 top-6 w-4 h-4 rounded-full border-2 border-indigo-600 dark:border-indigo-400 bg-slate-50 dark:bg-[#070B16]"
              />

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1426] p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-indigo-700 dark:text-indigo-400">
                      <GraduationCap className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="text-sm font-medium">
                        {edu.institution}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-base text-slate-600 dark:text-slate-300">
                      {edu.branch}
                    </p>
                  </div>

                  <div className="flex sm:flex-col sm:items-end gap-6 sm:gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200 dark:border-slate-800">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-right">
                        Expected Graduation
                      </p>
                      <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums sm:text-right">
                        {edu.expectedGraduation}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-right">
                        CGPA
                      </p>
                      <p className="font-mono text-sm font-semibold text-indigo-700 dark:text-indigo-400 tabular-nums sm:text-right">
                        {edu.cgpa}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
