import type {ComponentType} from 'react';
import {Code2, Cpu, Database, Globe, Wrench} from 'lucide-react';
import {SKILL_GROUPS} from '../data/portfolioData';

const SKILL_ICONS: Record<string, ComponentType<{className?: string}>> = {
  programming: Code2,
  web: Globe,
  database: Database,
  tools: Wrench,
  concepts: Cpu,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400 mb-2">
            Technical Skills
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Languages, Frameworks, Tools &amp; Core Foundations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => {
            const Icon = SKILL_ICONS[group.id] || Code2;
            return (
              <div
                key={group.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1426] p-6 flex flex-col"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-900/60 flex items-center justify-center text-indigo-700 dark:text-indigo-400 shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800/60">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center justify-between"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
