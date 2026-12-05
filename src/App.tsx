import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {EducationSection} from './components/EducationSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {MediaModal, MediaModalTarget} from './components/MediaModal';
import {Navbar} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import {SkillsSection} from './components/SkillsSection';

export default function App() {
  const [mediaTarget, setMediaTarget] = useState<MediaModalTarget>(null);

  return (
    <div className="min-h-screen bg-[#08090A] text-zinc-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-zinc-950"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          onInspectProject={(project) =>
            setMediaTarget({type: 'project', item: project})
          }
        />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />

      <MediaModal target={mediaTarget} onClose={() => setMediaTarget(null)} />
    </div>
  );
}
