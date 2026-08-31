import React from 'react';
import { ArrowUpRight, Award, TrendingUp, BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { achievements, educationList, certifications } from '../data/portfolioData';

export default function Insights({ onOpenResume }) {
  const milestoneCards = [
    {
      tag: "Venture & AI Leadership",
      title: "Artikin: Co-Founder & AI Architect",
      desc: "Led a cross-functional team of 10+ members to build an AI creative platform using LLMs, NLP, and Computer Vision. Pitch successfully attracted an international investment proposal from Ireland.",
      visualGradient: "linear-gradient(135deg, #f06a38 0%, #ff9f43 100%)",
      badge: "Ireland Investment Deal",
    },
    {
      tag: "Enterprise Impact",
      title: "₹1 Crore Turnover Platform",
      desc: "As a freelance full-stack engineer, architected and delivered an end-to-end scalable enterprise platform (React, Spring Boot, SQL, REST APIs), managing the entire SDLC to production.",
      visualGradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      badge: "₹1 Cr Annual Impact",
    },
    {
      tag: "Academic & Certifications",
      title: "KL University Distinction & Cloud Certifications",
      desc: "Pursuing B.Tech in AI & Data Science with an 8.64/10 CGPA. Certified in Oracle Cloud Infrastructure 2025 and Cambridge English Certified for professional excellence.",
      visualGradient: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
      badge: "CGPA 8.64 / 10.0",
    },
  ];

  return (
    <section id="experience" className="insights-section">
      <div className="container">
        <div className="section-header-center">
          <h2>Latest Milestones & Impact</h2>
          <p>Key ventures, business solutions, and academic achievements shaping my engineering journey.</p>
        </div>

        <div className="insights-grid">
          {milestoneCards.map((item, idx) => (
            <div key={idx} className="insight-card">
              {/* Media Art Banner */}
              <div className="insight-media">
                <div
                  className="insight-media-art"
                  style={{
                    background: item.visualGradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '24px',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(10px)',
                      padding: '8px 16px',
                      borderRadius: '999px',
                      color: '#ffffff',
                      fontWeight: '700',
                      fontSize: '13px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                    }}
                  >
                    {item.badge}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="insight-body">
                <div>
                  <div className="insight-tag">{item.tag}</div>
                  <h3 className="insight-title">{item.title}</h3>
                  <p className="insight-text">{item.desc}</p>
                </div>

                <button
                  onClick={onOpenResume}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#111113',
                    marginTop: '8px',
                    cursor: 'pointer',
                  }}
                >
                  <span>View Details in Resume</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
