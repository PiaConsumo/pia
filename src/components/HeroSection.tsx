import {ArrowDownRight} from 'lucide-react';
import {motion} from 'motion/react';
import {PORTFOLIO_PROFILE} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

export function HeroSection() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section
      id="top"
      className="relative border-b border-zinc-800/70 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium tracking-wide text-emerald-400">
                {PORTFOLIO_PROFILE.headlineRole}
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-50 text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {PORTFOLIO_PROFILE.fullName}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {PORTFOLIO_PROFILE.heroSummary}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111315] sm:min-h-[400px] lg:min-h-[430px]">
              <ResilientImage
                src={PORTFOLIO_PROFILE.profileImage}
                alt={PORTFOLIO_PROFILE.profileImageAlt}
                fallbackTitle="Profile Photo"
                fallbackSubtitle={PORTFOLIO_PROFILE.fullName}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
