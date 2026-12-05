import {motion} from 'motion/react';
import {PORTFOLIO_PROFILE} from '../data/portfolioData';
import {SectionHeader} from './SectionHeader';

export function AboutSection() {
  const {about} = PORTFOLIO_PROFILE;

  return (
    <section
      id="about"
      className="border-b border-zinc-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          indexLabel="01"
          title="About Me"
          description="Background, academic focus, and engineering aspirations."
        />

        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        >
          <div className="rounded-2xl border border-zinc-800/80 bg-[#111315] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-zinc-50">
              Personal Introduction
            </h3>
            <p className="mt-3 text-base leading-relaxed text-zinc-300">
              {about.introduction}
            </p>

            <div className="mt-7 border-t border-zinc-800/80 pt-6">
              <h3 className="text-lg font-semibold text-zinc-50">
                Educational Background
              </h3>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">
                {about.educationOverview}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
