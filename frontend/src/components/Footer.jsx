import React from 'react';
import { Mail, Phone, ArrowUp, Activity } from 'lucide-react';
import { useSelector } from 'react-redux';
import { GithubIcon, LinkedinIcon, BrandLogo } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onOpenContact, onOpenResume }) {
  // Real stats from Redux store (populated by trackVisit in App.jsx on load)
  const { views, visitors, isLive } = useSelector((state) => state.stats);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand & Bio */}
          <div className="footer-brand-bio">
            <div className="footer-logo">
              <BrandLogo size={22} />
              <span style={{ letterSpacing: '0.24em', textTransform: 'uppercase', fontWeight: 500, fontSize: '13.5px' }}>VISHNU SAI</span>
            </div>
            <p className="footer-bio-text">
              Software Engineer specializing in AI & Data Science, NLP, Computer Vision, and high-concurrency full-stack architectures.
            </p>
            <div className="footer-social-icons">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                title="GitHub"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                title="LinkedIn"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="footer-social-btn"
                title="Email"
              >
                <Mail size={16} />
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="footer-social-btn"
                title="Phone"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Column 1: Featured Work */}
          <div className="footer-col">
            <h5>Featured Work</h5>
            <ul className="footer-links">
              <li><a href="#projects">Rural Workforce AI Platform</a></li>
              <li><a href="#projects">Hand Gesture Music Controller</a></li>
              <li><a href="#projects">Artikin AI Creative Venture</a></li>
              <li><a href="#mobile-apps">Mobile Apps (Play Store & App Store)</a></li>
              <li><a href="#projects">TrustPay Guidewire Gateway</a></li>
            </ul>
          </div>

          {/* Column 2: Architecture */}
          <div className="footer-col">
            <h5>Architecture</h5>
            <ul className="footer-links">
              <li><a href="#intelligence">Inference Latency (&lt;15ms)</a></li>
              <li><a href="#foundation">Geospatial Matching Engine</a></li>
              <li><a href="#skills">Spring Boot & React Stack</a></li>
              <li><a href="#skills">PostgreSQL Database Design</a></li>
            </ul>
          </div>

          {/* Column 3: Contact & Links */}
          <div className="footer-col">
            <h5>Connect</h5>
            <ul className="footer-links">
              <li><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></li>
              <li><a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a></li>
              <li><button onClick={onOpenResume} style={{ color: '#9ba1b0', fontSize: '13px', textAlign: 'left' }}>View Resume</button></li>
              <li><button onClick={onOpenContact} style={{ color: '#9ba1b0', fontSize: '13px', textAlign: 'left' }}>Direct Message</button></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                padding: '5px 14px',
                borderRadius: '999px',
                fontSize: '11.5px',
                color: '#e2e8f0',
              }}
            >
              <span
                className="status-dot"
                style={{
                  width: '6px',
                  height: '6px',
                  background: '#eef0f2',
                  display: 'inline-block',
                  boxShadow: isLive ? '0 0 8px rgba(238, 240, 242, 0.85)' : 'none',
                  animation: isLive ? 'pulse 2s infinite' : 'none',
                }}
              />
              <span><strong>{views.toLocaleString()}</strong> Views</span>
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>•</span>
              <span><strong>{visitors.toLocaleString()}</strong> Visitors</span>
            </div>

            <button
              onClick={scrollToTop}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: '600',
                background: 'rgba(255, 255, 255, 0.08)',
                padding: '6px 12px',
                borderRadius: '999px',
                transition: '0.2s',
              }}
            >
              <span>Back to Top</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
