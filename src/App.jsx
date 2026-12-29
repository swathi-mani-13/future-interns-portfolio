import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroMasthead from './components/HeroMasthead';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import NewspaperIntro from './components/NewspaperIntro';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  return (
    <>
      {showIntro && <NewspaperIntro onComplete={() => setShowIntro(false)} />}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <HeroMasthead />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
      </main>
      <ContactSection />
    </>
  );
}
