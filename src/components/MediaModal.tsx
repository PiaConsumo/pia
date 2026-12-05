import {useEffect} from 'react';
import {Github, X} from 'lucide-react';
import {CertificateEntry, ProjectItem} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

export type MediaModalTarget =
  | {type: 'project'; item: ProjectItem}
  | {type: 'certificate'; item: CertificateEntry}
  | null;

interface MediaModalProps {
  target: MediaModalTarget;
  onClose: () => void;
}

export function MediaModal({target, onClose}: MediaModalProps) {
  useEffect(() => {
    if (!target) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#111315] text-zinc-100 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-emerald-400">
              {target.type === 'project'
                ? `${target.item.category} · ${target.item.year}`
                : `${target.item.category} · ${target.item.date}`}
            </p>
            <h2
              id="media-modal-title"
              className="mt-1 text-lg font-semibold text-zinc-50"
            >
              {target.item.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#181B20] text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {(target.type === 'project' || target.item.image) && (
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#0B0D0F]">
              <ResilientImage
                src={target.item.image}
                alt={
                  target.type === 'project'
                    ? target.item.imageAlt
                    : target.item.imageAlt || target.item.title
                }
                fallbackTitle={target.item.title}
                className="aspect-[16/10] w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          )}

          {target.type === 'project' ? (
            <div className="mt-6 space-y-5">
              <p className="text-sm leading-relaxed text-zinc-300">
                {target.item.fullDescription}
              </p>

              <div className="border-t border-zinc-800/80 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-zinc-400">
                  Key Implementation Highlights
                </h3>
                <ul className="mt-3 space-y-2">
                  {target.item.highlights.map((highlight) => (
                    <li key={highlight} className="text-sm text-zinc-200">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-zinc-800/80 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-zinc-400">
                  Technologies Used
                </h3>
                <p className="mt-2 font-mono text-xs text-emerald-400">
                  {target.item.technologies.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-5">
                <a
                  href={target.item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700 bg-[#15181C] px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-zinc-500 whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View GitHub Repository</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-medium text-zinc-200">
                  Issued by {target.item.issuer}
                </p>
                <span className="font-mono text-xs text-zinc-400">
                  {target.item.credentialRef}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-300">
                {target.item.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
