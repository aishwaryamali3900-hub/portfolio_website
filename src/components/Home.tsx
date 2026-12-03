import {useEffect, useState} from 'react';
import {
  ArrowDownToLine,
  ArrowRight,
  Github,
  Linkedin,
  MapPin,
  User,
} from 'lucide-react';
import {motion} from 'motion/react';
import {HERO_INTRODUCTION, PERSONAL_INFO} from '../data/portfolioData';

interface HomeProps {
  resumeAvailable: boolean;
}

export default function Home({resumeAvailable}: HomeProps) {
  const [imageSrc, setImageSrc] = useState<string>(PERSONAL_INFO.profileArtwork);
  const [hasCustomPhoto, setHasCustomPhoto] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active) {
        setImageSrc(PERSONAL_INFO.customProfilePath);
        setHasCustomPhoto(true);
        setImageFailed(false);
      }
    };
    img.onerror = () => {
      if (active) {
        setImageSrc(PERSONAL_INFO.profileArtwork);
        setHasCustomPhoto(false);
      }
    };
    img.src = PERSONAL_INFO.customProfilePath;

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="home"
      className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-indigo-700 dark:text-indigo-400 font-medium mb-4">
              <span>{PERSONAL_INFO.role}</span>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] text-balance mb-6">
              {PERSONAL_INFO.name}
            </h1>

            <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-[65ch] mb-8">
              {HERO_INTRODUCTION.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#070B16]"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {resumeAvailable ? (
                <a
                  href={PERSONAL_INFO.resumePdfPath}
                  download="Aishwarya_Shankar_Mali_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1426] hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-900 dark:text-slate-100 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <a
                  href="#resume"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1426] hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-900 dark:text-slate-100 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              )}

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex items-stretch"
          >
            <div className="relative w-full min-h-[320px] sm:min-h-[380px] lg:h-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
              {!imageFailed ? (
                <img
                  src={imageSrc}
                  alt={
                    hasCustomPhoto
                      ? `Portrait of ${PERSONAL_INFO.name}`
                      : `Profile placeholder visual for ${PERSONAL_INFO.name}`
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0B1224] via-[#111C38] to-[#1D2448] text-slate-100">
                  <div className="w-20 h-20 rounded-full border border-indigo-400/40 bg-indigo-500/10 flex items-center justify-center mb-4">
                    <User className="w-9 h-9 text-indigo-300" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="text-xs text-slate-300 mt-1 text-center">
                    Profile Image Placeholder
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="text-xs text-slate-200/90 mt-0.5">
                      {hasCustomPhoto
                        ? 'REVA University · CSE (AI & ML)'
                        : 'Profile Placeholder · Add public/profile.jpg'}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-indigo-200 tabular-nums shrink-0">
                    {PERSONAL_INFO.initials}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              University
            </p>
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-1">
              REVA University
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Specialization
            </p>
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-1">
              AI &amp; ML
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Academic Performance
            </p>
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-1 tabular-nums">
              9.0 CGPA
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Expected Graduation
            </p>
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-1 tabular-nums">
              2029
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
