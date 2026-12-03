import {useEffect, useState} from 'react';
import {
  ArrowDownToLine,
  Eye,
  FileText,
  Maximize2,
  RefreshCw,
  X,
} from 'lucide-react';
import {PERSONAL_INFO} from '../data/portfolioData';

interface ResumeProps {
  resumeAvailable: boolean;
  checkingResume: boolean;
  onRecheckResume: () => void;
}

export default function Resume({
  resumeAvailable,
  checkingResume,
  onRecheckResume,
}: ResumeProps) {
  const [showInlinePreview, setShowInlinePreview] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFullscreenOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleUnavailableClick = (action: 'download' | 'preview') => {
    setShowInlinePreview(true);
    setNoticeMessage(
      action === 'download'
        ? 'No uploaded PDF was found at public/resume.pdf yet. Place your resume PDF at public/resume.pdf to activate direct download.'
        : 'Place your uploaded resume PDF at public/resume.pdf to view the embedded PDF preview.',
    );
  };

  return (
    <section
      id="resume"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1426] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400 mb-2">
                Resume
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Curriculum Vitae &amp; PDF Preview
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                Download or preview my official resume PDF directly from{' '}
                <code className="font-mono text-xs text-indigo-700 dark:text-indigo-300">
                  public/resume.pdf
                </code>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {resumeAvailable ? (
                <a
                  href={PERSONAL_INFO.resumePdfPath}
                  download="Aishwarya_Shankar_Mali_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnavailableClick('download')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                >
                  <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  if (!resumeAvailable) {
                    handleUnavailableClick('preview');
                  } else {
                    setNoticeMessage(null);
                    setShowInlinePreview((prev) => !prev);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>
                  {showInlinePreview ? 'Hide Preview' : 'Preview Resume'}
                </span>
              </button>

              {resumeAvailable && (
                <button
                  type="button"
                  onClick={() => setFullscreenOpen(true)}
                  aria-label="Open full-screen resume preview"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  <span>Full View</span>
                </button>
              )}
            </div>
          </div>

          {noticeMessage && (
            <div
              role="status"
              className="mt-6 rounded-lg border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/70 dark:bg-indigo-950/30 px-4 py-3 text-sm text-slate-800 dark:text-slate-200"
            >
              {noticeMessage}
            </div>
          )}

          {showInlinePreview && (
            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
              {resumeAvailable ? (
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 h-[560px]">
                  <object
                    data={PERSONAL_INFO.resumePdfPath}
                    type="application/pdf"
                    className="w-full h-full"
                    aria-label="Aishwarya Shankar Mali Resume PDF Preview"
                  >
                    <iframe
                      src={PERSONAL_INFO.resumePdfPath}
                      title="Aishwarya Shankar Mali Resume PDF"
                      className="w-full h-full border-0"
                    />
                  </object>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#090F1D] p-8 text-center">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-900/70 flex items-center justify-center text-indigo-700 dark:text-indigo-400 mx-auto mb-4">
                    <FileText className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Resume PDF Not Placed Yet
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto mt-2 leading-relaxed">
                    To preserve your original formatting without generating a
                    substitute document, copy your resume PDF into{' '}
                    <code className="font-mono text-xs text-indigo-700 dark:text-indigo-300">
                      public/resume.pdf
                    </code>
                    . Once added, both the live preview and download button will
                    serve your exact PDF.
                  </p>
                  <button
                    type="button"
                    onClick={onRecheckResume}
                    disabled={checkingResume}
                    className="mt-5 inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${checkingResume ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>
                      {checkingResume ? 'Checking...' : 'Check for resume.pdf'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {fullscreenOpen && resumeAvailable && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen Resume PDF Viewer"
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/90 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setFullscreenOpen(false)}
        >
          <div
            className="max-w-5xl w-full mx-auto flex-1 flex flex-col rounded-2xl border border-slate-800 bg-[#0D1426] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
              <p className="font-display text-sm font-semibold text-white">
                {PERSONAL_INFO.name} — Resume
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.resumePdfPath}
                  download="Aishwarya_Shankar_Mali_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium"
                >
                  <ArrowDownToLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setFullscreenOpen(false)}
                  aria-label="Close resume viewer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-950">
              <iframe
                src={PERSONAL_INFO.resumePdfPath}
                title="Full-screen Resume PDF"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
