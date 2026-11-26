import React, { useState, useEffect } from 'react';
import { Sparkles, FileText, Send, Menu, X, ArrowUpRight, Download } from 'lucide-react';
import { BrandLogo } from './Icons';
import { personalInfo } from '../data/portfolioData';
import { downloadResumePDF } from '../utils/downloadResume';

export default function Navbar({ onOpenContact, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      setPastHero(window.scrollY > Math.max(300, window.innerHeight * 0.7));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Intelligence', href: '#intelligence' },
    { label: 'Projects', href: '#projects' },
    { label: 'Apps', href: '#mobile-apps' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
  ];

  return (
    <header className={`nav-wrapper ${pastHero || mobileMenuOpen ? 'nav-wrapper--visible' : 'nav-wrapper--hidden'}`}>
      <nav className={`capsule-nav ${scrolled ? 'nav-scrolled' : ''}`}>
        {/* Brand Logo */}
        <a href="#overview" className="nav-brand">
          <BrandLogo size={20} />
          <span className="brand-text" style={{ letterSpacing: '0.24em', textTransform: 'uppercase', fontWeight: 500, fontSize: '13px' }}>VISHNU SAI</span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="nav-actions">
          <div className="status-indicator">
            <span className="status-dot"></span>
            <span>Available for SWE / ML</span>
          </div>

          <button
            onClick={downloadResumePDF}
            className="btn-nav-primary nav-resume-btn"
            title="Download PDF Resume"
          >
            <Download size={14} />
            <span>Resume</span>
          </button>

          <button
            onClick={onOpenContact}
            className="btn-hero-dark nav-contact-btn"
            title="Open Contact Dialog"
          >
            <Send size={13} />
            <span>Contact</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Backdrop and Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="mobile-nav-backdrop"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="mobile-nav-drawer">
            <div className="mobile-nav-links">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-nav-link"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mobile-nav-actions">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  downloadResumePDF();
                }}
                className="mobile-nav-btn mobile-nav-btn-light"
              >
                <Download size={16} /> Download Resume
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="mobile-nav-btn mobile-nav-btn-primary"
              >
                <Send size={16} /> Contact
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
