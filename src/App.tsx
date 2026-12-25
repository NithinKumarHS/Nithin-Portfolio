import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutBento } from './components/AboutBento';
import { ProjectsSection } from './components/ProjectsSection';
import { InteractiveResume } from './components/InteractiveResume';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const handleSelectSkillFromResume = (skill: string) => {
    setSelectedSkill((prev) => {
      const next = prev === skill ? null : skill;
      if (next) {
        const projectsEl = document.getElementById('projects');
        if (projectsEl) {
          projectsEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
      return next;
    });
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0F] text-[#F3F4F6]">
      {/* Subtle film-grain texture */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <AboutBento />
        <ProjectsSection
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />
        <InteractiveResume
          selectedSkill={selectedSkill}
          onSelectSkill={handleSelectSkillFromResume}
        />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
