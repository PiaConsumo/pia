import {useState} from 'react';
import {Award, BookOpenCheck, Expand, ShieldCheck} from 'lucide-react';
import {motion} from 'motion/react';
import {
  CERTIFICATES_LIST,
  CertificateCategory,
  CertificateEntry,
} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';
import {SectionHeader} from './SectionHeader';

interface CertificatesSectionProps {
  onInspectCertificate: (certificate: CertificateEntry) => void;
}

const CERT_FILTERS: ('All' | CertificateCategory)[] = [
  'All',
  'Certification',
  'Training & Seminar',
  'Award',
];

const CATEGORY_ICON: Record<CertificateCategory, typeof Award> = {
  Certification: ShieldCheck,
  'Training & Seminar': BookOpenCheck,
  Award: Award,
};

export function CertificatesSection({
  onInspectCertificate,
}: CertificatesSectionProps) {
  const [filter, setFilter] = useState<'All' | CertificateCategory>('All');

  const items =
    filter === 'All'
      ? CERTIFICATES_LIST
      : CERTIFICATES_LIST.filter((item) => item.category === filter);

  return (
    <section
      id="certificates"
      className="border-b border-zinc-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            indexLabel="05"
            title="Certificates & Achievements"
            description="Technical certifications, workshops, seminars, and academic or competition awards."
          />

          <div
            role="tablist"
            aria-label="Filter certificates and achievements"
            className="mb-10 flex flex-wrap items-center gap-1 rounded-xl border border-zinc-800/80 bg-[#111315] p-1 md:mb-12"
          >
            {CERT_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                onClick={() => setFilter(item)}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                  filter === item
                    ? 'bg-emerald-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((cert, index) => {
            const Icon = CATEGORY_ICON[cert.category];
            return (
              <motion.article
                key={cert.id}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#111315] transition-colors duration-200 hover:border-zinc-700"
              >
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => onInspectCertificate(cert)}
                    aria-label={`View full certificate for ${cert.title}`}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-800/80 bg-[#0C0E10] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <ResilientImage
                      src={cert.image}
                      alt={cert.imageAlt || cert.title}
                      fallbackTitle={cert.title}
                      fallbackSubtitle={cert.issuer}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700/80 bg-[#08090A]/80 text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs text-zinc-400 tabular-nums">
                        <span className="font-medium text-emerald-400">
                          {cert.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{cert.date}</span>
                      </div>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#16191D] text-emerald-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold leading-snug text-zinc-50">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-300">
                      {cert.issuer}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-zinc-800/80 pt-4 text-xs">
                    <span className="font-mono text-zinc-400">
                      {cert.credentialRef}
                    </span>
                    {cert.image && (
                      <button
                        type="button"
                        onClick={() => onInspectCertificate(cert)}
                        className="font-medium text-emerald-400 transition-colors hover:text-emerald-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                      >
                        Inspect Certificate
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
