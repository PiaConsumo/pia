import {PORTFOLIO_PROFILE} from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/80 bg-[#08090A] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="text-sm font-semibold text-zinc-100">
            {PORTFOLIO_PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            © {year} · {PORTFOLIO_PROFILE.degreeShort} Portfolio
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
          <a
            href="#about"
            className="transition-colors hover:text-emerald-400 whitespace-nowrap"
          >
            About
          </a>
          <a
            href="#skills"
            className="transition-colors hover:text-emerald-400 whitespace-nowrap"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-emerald-400 whitespace-nowrap"
          >
            Projects
          </a>
          <a
            href="#education"
            className="transition-colors hover:text-emerald-400 whitespace-nowrap"
          >
            Education
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-emerald-400 whitespace-nowrap"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
