import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import CreativeIntelligence from './components/CreativeIntelligence';
import FoundationBento from './components/FoundationBento';
import Workbench from './components/Workbench';
import Projects from './components/Projects';
import QuoteBanner from './components/QuoteBanner';
import Insights from './components/Insights';
import SkillsMatrix from './components/SkillsMatrix';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import { ContactModal, ProjectModal, ResumeModal } from './components/Modals';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="portfolio-app">
      {/* Floating Capsule Nav */}
      <Navbar
        onOpenContact={() => setIsContactOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onOpenContact={() => setIsContactOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Ticker Marquee */}
      <Ticker />

      {/* Creative Intelligence (Floating Cards Showcase) */}
      <CreativeIntelligence />

      {/* Foundation Bento (Interactive Split Two-Column) */}
      <FoundationBento />

      {/* Interactive Workbench / Code Runner */}
      <Workbench />

      {/* Projects 2x2 Bento Grid */}
      <Projects onSelectProject={(project) => setSelectedProject(project)} />

      {/* Leadership Quote Banner */}
      <QuoteBanner />

      {/* Latest Insights & Career Highlights (3-Card Showcase) */}
      <Insights onOpenResume={() => setIsResumeOpen(true)} />

      {/* Technical Skills Matrix & Certifications */}
      <SkillsMatrix />

      {/* Call to Action Banner */}
      <CtaBanner
        onOpenContact={() => setIsContactOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Footer */}
      <Footer
        onOpenContact={() => setIsContactOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Interactive Modals */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
