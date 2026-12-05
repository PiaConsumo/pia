import {useState} from 'react';
import {Code2, Cpu, Database, Globe, Smartphone} from 'lucide-react';
import {motion} from 'motion/react';
import {SKILL_GROUPS, SkillDomainId} from '../data/portfolioData';
import {SectionHeader} from './SectionHeader';

const DOMAIN_ICONS: Record<SkillDomainId, typeof Code2> = {
  languages: Code2,
  web: Globe,
  mobile: Smartphone,
  database: Database,
  iot: Cpu,
};

type FilterValue = 'all' | SkillDomainId;

export function SkillsSection() {
  const [selectedDomain, setSelectedDomain] = useState<FilterValue>('all');

  const visibleGroups =
    selectedDomain === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedDomain);

  return (
    <section
      id="skills"
      className="border-b border-zinc-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            indexLabel="02"
            title="Technical Skills"
            description="Foundational web layout and database skills I use across coursework and personal projects."
          />

          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="mb-10 flex flex-wrap items-center gap-1 rounded-xl border border-zinc-800/80 bg-[#111315] p-1 md:mb-12"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDomain === 'all'}
              onClick={() => setSelectedDomain('all')}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                selectedDomain === 'all'
                  ? 'bg-emerald-500 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              All Areas
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedDomain === group.id}
                onClick={() => setSelectedDomain(group.id)}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                  selectedDomain === group.id
                    ? 'bg-emerald-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {group.id === 'iot'
                  ? 'IoT & Hardware'
                  : group.id === 'mobile'
                    ? 'Mobile'
                    : group.id === 'database'
                      ? 'Database'
                      : group.id === 'web'
                        ? 'Web'
                        : 'Languages'}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleGroups.length <= 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group, index) => {
            const Icon = DOMAIN_ICONS[group.id];
            const spanClass =
              selectedDomain === 'all' && group.id === 'iot'
                ? 'md:col-span-2 lg:col-span-2'
                : '';

            return (
              <motion.article
                key={group.id}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{
                  duration: 0.3,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`rounded-2xl border border-zinc-800/80 bg-[#111315] p-6 transition-colors duration-200 hover:border-zinc-700 ${spanClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-50">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {group.summary}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <ul className="mt-6 divide-y divide-zinc-800/60 border-t border-zinc-800/70">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <span className="text-sm font-medium text-zinc-100">
                        {item.name}
                      </span>
                      <span className="text-xs text-zinc-400 sm:text-right">
                        {item.context}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
