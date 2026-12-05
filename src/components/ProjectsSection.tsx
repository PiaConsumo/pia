import {useState} from 'react';
import {Expand, Github} from 'lucide-react';
import {motion} from 'motion/react';
import {PROJECTS, ProjectCategory, ProjectItem} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';
import {SectionHeader} from './SectionHeader';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

const DISTINCT_CATEGORIES = Array.from(
  new Set(PROJECTS.map((project) => project.category)),
);

const PROJECT_FILTERS: ('All' | ProjectCategory)[] = [
  'All',
  ...DISTINCT_CATEGORIES,
];

export function ProjectsSection({onInspectProject}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>(
    'All',
  );

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="border-b border-zinc-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            indexLabel="03"
            title="Selected Projects"
            description="Web interfaces and coursework projects built with HTML5 and CSS."
          />

          {DISTINCT_CATEGORIES.length > 1 && (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="mb-10 flex flex-wrap items-center gap-1 rounded-xl border border-zinc-800/80 bg-[#111315] p-1 md:mb-12"
            >
              {PROJECT_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                    activeFilter === filter
                      ? 'bg-emerald-500 text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          className={`grid grid-cols-1 gap-8 ${
            filteredProjects.length === 2 || filteredProjects.length === 4
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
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
              <button
                type="button"
                onClick={() => onInspectProject(project)}
                aria-label={`Inspect ${project.title} details`}
                className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-800/80 bg-[#0C0E10] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  fallbackSubtitle={project.category}
                  className="h-full w-full"
                  imgClassName={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                    project.id === 'project-iot-telemetry'
                      ? 'bg-[#09070F] object-contain p-2'
                      : project.id === 'project-web-workspace'
                        ? 'bg-[#0C0E10] object-contain p-2'
                        : 'object-cover'
                  }`}
                />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700/80 bg-[#08090A]/80 text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-lg font-semibold leading-snug text-zinc-50">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="text-left transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-800/80 pt-4">
                  <p className="font-mono text-xs leading-relaxed text-zinc-300">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub Repo</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
