import React, { useState } from 'react';
import { ArrowRight, Sparkles, Code, Terminal, Award, FileText, CheckCircle2, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { downloadResumePDF } from '../utils/downloadResume';

export default function Hero({ onOpenContact, onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="overview" className="hero-section">
      <div className="container">
        {/* Top Tagline Pill */}
        <div className="hero-tagline-wrap">
          <Sparkles size={14} color="#f06a38" />
          <span>Software Engineer · AI & Data Science</span>
        </div>

        {/* Main Headline */}
        <h1 className="hero-title">
          Bring intelligent systems <br />
          into <span className="text-gradient-warm">clear focus</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle">
          I am <strong>{personalInfo.name}</strong> — co-founder at Artikin and full-stack AI engineer. 
          I build high-throughput microservices, NLP pipelines, and computer vision systems that drive measurable business impact.
        </p>

        {/* Hero Actions */}
        <div className="hero-cta-group">
          <a href="#projects" className="btn-hero-dark">
            <span>Explore Projects</span>
            <ArrowRight size={16} />
          </a>

          <button onClick={downloadResumePDF} className="btn-hero-outline" title="Download Printable Resume">
            <Download size={16} color="#f06a38" />
            <span style={{ fontWeight: '700' }}>Download Resume</span>
          </button>

          <button onClick={onOpenResume} className="btn-hero-outline" title="View Full Resume Modal">
            <FileText size={16} />
            <span>View Resume</span>
          </button>

          <button onClick={handleCopyEmail} className="btn-hero-outline" title="Copy Email">
            {copied ? (
              <>
                <CheckCircle2 size={16} color="#10b981" />
                <span style={{ color: '#10b981' }}>Email Copied!</span>
              </>
            ) : (
              <>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>{personalInfo.email}</span>
              </>
            )}
          </button>
        </div>

        {/* Hero Visual Artwork Card (Matching Demo Multi-diagonal Streak Layout) */}
        <div className="hero-visual-card">
          <div className="hero-visual-gradient"></div>
          <div className="hero-visual-streak"></div>

          <div className="hero-visual-content">
            {/* Top Row Badges */}
            <div className="hero-badge-row">
              <div className="glass-chip">
                <Sparkles size={14} color="#ffbd2e" />
                <span>Artikin Co-Founder · Led 10+ Engineers</span>
              </div>

              <div className="glass-chip">
                <Award size={14} color="#27c93f" />
                <span>₹1 Cr Business Turnover Delivered</span>
              </div>

              <div className="glass-chip">
                <Code size={14} color="#38bdf8" />
                <span>KL University · CGPA 8.64/10</span>
              </div>
            </div>

            {/* Bottom Glass Metric Panel */}
            <div className="hero-bottom-stats">
              <div className="hero-stat-item">
                <h4>&lt; 15ms</h4>
                <p>Real-Time Vision & Gesture Latency</p>
              </div>
              <div className="hero-stat-item">
                <h4>10+ Team</h4>
                <p>Engineering & Venture Leadership</p>
              </div>
              <div className="hero-stat-item">
                <h4>100% SDLC</h4>
                <p>Architecture to Cloud Deployment</p>
              </div>
              <div className="hero-stat-item">
                <h4>Global</h4>
                <p>Ireland Investment Proposal Attracted</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
