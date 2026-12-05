import {useEffect} from 'react';
import {Download, Printer, X} from 'lucide-react';
import {
  CERTIFICATES_LIST,
  EDUCATION_LIST,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({open, onClose}: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTextCv = () => {
    const lines = [
      PORTFOLIO_PROFILE.fullName,
      PORTFOLIO_PROFILE.headlineRole,
      `${PORTFOLIO_PROFILE.location} | ${PORTFOLIO_PROFILE.email} | ${PORTFOLIO_PROFILE.githubHandle}`,
      '',
      'SUMMARY',
      PORTFOLIO_PROFILE.about.introduction,
      '',
      'EDUCATION',
      ...EDUCATION_LIST.map(
        (edu) =>
          `- ${edu.degree} — ${edu.school} (${edu.period})\n  Achievements: ${edu.achievements.join('; ')}`,
      ),
      '',
      'TECHNICAL SKILLS',
      ...SKILL_GROUPS.map(
        (group) =>
          `- ${group.title}: ${group.items.map((item) => item.name).join(', ')}`,
      ),
      '',
      'PROJECTS',
      ...PROJECTS.map(
        (proj) =>
          `- ${proj.title} (${proj.year}) [${proj.technologies.join(', ')}]\n  ${proj.shortDescription}\n  Repo: ${proj.githubUrl}`,
      ),
      '',
      'CERTIFICATES & ACHIEVEMENTS',
      ...CERTIFICATES_LIST.map(
        (cert) => `- ${cert.title} — ${cert.issuer} (${cert.date})`,
      ),
    ];

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'developer-cv-template.txt';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#111315] text-zinc-100 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-6 py-4">
          <div>
            <h2 id="cv-modal-title" className="text-base font-semibold text-zinc-50">
              Curriculum Vitae Preview
            </h2>
            <p className="text-xs text-zinc-400">
              Generated directly from your portfolio placeholders
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-[#181B20] text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6 sm:p-8">
          <div className="border-b border-zinc-800 pb-5">
            <h3 className="text-2xl font-bold text-zinc-50">
              {PORTFOLIO_PROFILE.fullName}
            </h3>
            <p className="mt-1 text-sm font-medium text-emerald-400">
              {PORTFOLIO_PROFILE.headlineRole}
            </p>
            <p className="mt-2 font-mono text-xs text-zinc-400">
              {PORTFOLIO_PROFILE.location} · {PORTFOLIO_PROFILE.email} ·{' '}
              {PORTFOLIO_PROFILE.githubHandle}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wider text-zinc-400">
              PROFILE
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {PORTFOLIO_PROFILE.about.introduction}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wider text-zinc-400">
              EDUCATION
            </h4>
            <div className="mt-2 space-y-3">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-zinc-100">
                      {edu.degree} — {edu.school}
                    </p>
                    <span className="font-mono text-xs text-zinc-400">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    {edu.achievements.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wider text-zinc-400">
              TECHNICAL SKILLS
            </h4>
            <div className="mt-2 space-y-2">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id} className="text-sm text-zinc-300">
                  <span className="font-semibold text-zinc-100">
                    {group.title}:{' '}
                  </span>
                  {group.items.map((item) => item.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wider text-zinc-400">
              PROJECTS
            </h4>
            <div className="mt-2 space-y-3">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <p className="text-sm font-semibold text-zinc-100">
                    {project.title}{' '}
                    <span className="font-mono text-xs font-normal text-zinc-400">
                      ({project.technologies.join(', ')})
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {project.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-zinc-800 bg-[#0D0F12] px-6 py-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700 bg-[#15181C] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 whitespace-nowrap shrink-0"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadTextCv}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download CV (.txt)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
