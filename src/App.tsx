/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsAndCredentialsSection } from './components/SkillsAndCredentialsSection';
import { ContactSection } from './components/ContactSection';
import { PROFILE } from './data/portfolioData';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#232632]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsAndCredentialsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-[#CBB2E8]/45 bg-white py-10">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-4 px-6 text-sm text-[#232632]/75 sm:flex-row sm:items-center md:px-10">
          <p>
            <span className="font-serif font-medium text-[#3B185F]">{PROFILE.name}</span>
            <span aria-hidden="true"> · </span>
            <span>{PROFILE.degree}</span>
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#about" className="hover:text-[#6E3B9E] transition-colors">
              About
            </a>
            <a href="#experience" className="hover:text-[#6E3B9E] transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-[#6E3B9E] transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-[#6E3B9E] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
