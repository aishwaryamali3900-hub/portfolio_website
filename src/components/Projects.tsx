import {useEffect, useState} from 'react';
import {
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  X,
} from 'lucide-react';
import {PERSONAL_INFO, PROJECTS, type ProjectItem} from '../data/portfolioData';

interface ModalState {
  project: ProjectItem;
  actionType: 'github' | 'demo';
}

export default function Projects() {
  const [modalState, setModalState] = useState<ModalState | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalState(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400 mb-2">
            Projects
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Selected Academic, Web &amp; Hackathon Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => {
            const metaLine = [project.category, ...project.technologies].join(
              ' · ',
            );
            const hasGithubUrl = Boolean(project.githubUrl.trim());
            const hasLiveUrl = Boolean(project.liveUrl.trim());

            return (
              <article
                key={project.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1426] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-slate-900 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0B1224] to-[#1A2546] text-slate-200">
                      <Layers className="w-8 h-8 text-indigo-400 mb-2" aria-hidden="true" />
                      <p className="font-display text-sm font-semibold text-center">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-indigo-700 dark:text-indigo-400 mb-2">
                    {metaLine}
                  </p>

                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {project.title}
                    {project.subtitle ? (
                      <span className="block text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                        {project.subtitle}
                      </span>
                    ) : null}
                  </h3>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                    {project.description.map((point, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center gap-3">
                    {hasGithubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setModalState({project, actionType: 'github'})
                        }
                        className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </button>
                    )}

                    {hasLiveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setModalState({project, actionType: 'demo'})
                        }
                        className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {modalState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setModalState(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1426] p-6 sm:p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-medium text-indigo-700 dark:text-indigo-400 mb-1">
                  {[
                    modalState.project.category,
                    ...modalState.project.technologies,
                  ].join(' · ')}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-slate-900 dark:text-white"
                >
                  {modalState.project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setModalState(null)}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 aspect-[16/9] mb-4 bg-slate-900">
              <img
                src={modalState.project.image}
                alt={modalState.project.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 mb-5">
              {modalState.project.description.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 text-xs text-slate-600 dark:text-slate-300 space-y-1.5 mb-5">
              <div className="flex items-center gap-2 font-medium text-slate-900 dark:text-slate-100">
                <FolderGit2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <span>
                  {modalState.actionType === 'github'
                    ? 'Repository Link Placeholder'
                    : 'Live Demo Link Placeholder'}
                </span>
              </div>
              <p>
                A direct project-specific{' '}
                {modalState.actionType === 'github'
                  ? 'repository URL'
                  : 'deployment URL'}{' '}
                has not been added yet. Update{' '}
                <code className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">
                  {modalState.actionType === 'github' ? 'githubUrl' : 'liveUrl'}
                </code>{' '}
                for this entry in{' '}
                <code className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">
                  src/data/portfolioData.ts
                </code>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium whitespace-nowrap transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>Visit GitHub Profile</span>
              </a>
              <button
                type="button"
                onClick={() => setModalState(null)}
                className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
