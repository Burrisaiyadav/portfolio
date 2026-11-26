import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { trackVisit } from './store/statsSlice';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import CreativeIntelligence from './components/CreativeIntelligence';
import FoundationBento from './components/FoundationBento';
import Workbench from './components/Workbench';
import Projects from './components/Projects';
import AppStoreShowcase from './components/AppStoreShowcase';
import QuoteBanner from './components/QuoteBanner';
import Insights from './components/Insights';
import SkillsMatrix from './components/SkillsMatrix';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import { ContactModal, ProjectModal, ResumeModal } from './components/Modals';

export default function App() {
  const dispatch = useDispatch();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Track real visit on initial page load
  useEffect(() => {
    dispatch(trackVisit());
  }, [dispatch]);

  return (
    <div className="portfolio-app">
      {/* Precision Custom Cursor */}
      <CustomCursor />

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

      {/* Production Mobile Deployments (Play Store & App Store) */}
      <AppStoreShowcase />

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
