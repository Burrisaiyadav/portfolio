import React, { useState, useEffect } from 'react';
import { Sparkles, FileText, Send, Menu, X, ArrowUpRight, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { downloadResumePDF } from '../utils/downloadResume';

export default function Navbar({ onOpenContact, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Intelligence', href: '#intelligence' },
    { label: 'Foundation', href: '#foundation' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
  ];

  return (
    <header className="nav-wrapper">
      <nav className={`capsule-nav ${scrolled ? 'nav-scrolled' : ''}`}>
        {/* Brand Logo */}
        <a href="#overview" className="nav-brand">
          <div className="brand-icon">V</div>
          <span className="brand-text">Vishnu Sai</span>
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
            className="btn-nav-primary"
            title="Download PDF Resume"
            style={{ background: 'linear-gradient(135deg, #f06a38, #ff9f43)', color: '#ffffff' }}
          >
            <Download size={14} />
            <span>Resume</span>
          </button>

          <button
            onClick={onOpenContact}
            className="btn-hero-dark"
            style={{ padding: '7px 14px', fontSize: '13px' }}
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

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '75px',
            left: '20px',
            right: '20px',
            background: 'rgba(17, 17, 19, 0.98)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            padding: '24px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: '#ffffff',
                fontSize: '16px',
                fontWeight: '600',
                padding: '10px 14px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
              }}
            >
              {link.label}
            </a>
          ))}

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                downloadResumePDF();
              }}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '12px',
                background: '#ffffff',
                color: '#111113',
                fontWeight: '700',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <Download size={16} /> Download Resume
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #f06a38, #ff9f43)',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <Send size={16} /> Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
