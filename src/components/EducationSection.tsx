import {GraduationCap} from 'lucide-react';
import {motion} from 'motion/react';
import {EDUCATION_LIST} from '../data/portfolioData';
import {SectionHeader} from './SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-zinc-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          indexLabel="04"
          title="Education"
          description="Academic institutions, degree programs, coursework, and scholarly achievements."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EDUCATION_LIST.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{
                duration: 0.3,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#111315] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-400 tabular-nums">
                    <span className="font-medium text-emerald-400">
                      {edu.status}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{edu.period}</span>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-zinc-50">
                  {edu.degree}
                </h3>
                {(edu.school || edu.location) && (
                  <p className="mt-1.5 text-sm font-medium text-zinc-300">
                    {edu.school}
                    {edu.location && (
                      <>
                        <span className="mx-2 text-zinc-600" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-zinc-400">{edu.location}</span>
                      </>
                    )}
                  </p>
                )}

                {edu.achievements.length > 0 && (
                  <div className="mt-6 border-t border-zinc-800/80 pt-5">
                    <h4 className="text-xs font-semibold tracking-wide text-zinc-400">
                      Academic Achievements
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {edu.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="text-sm leading-relaxed text-zinc-200"
                        >
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {edu.coursework.length > 0 && (
                <div className="mt-6 border-t border-zinc-800/80 pt-5">
                  <h4 className="text-xs font-semibold tracking-wide text-zinc-400">
                    Relevant Coursework
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {edu.coursework.join(' · ')}
                  </p>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
