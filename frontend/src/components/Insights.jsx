import React from 'react';
import { ArrowUpRight, Award, TrendingUp, BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { achievements, educationList, certifications } from '../data/portfolioData';

export default function Insights({ onOpenResume }) {
  const milestoneCards = [
    {
      num: "01",
      tag: "Venture & AI Leadership",
      title: "Artikin: Co-Founder & AI Architect",
      desc: "Led a cross-functional team of 10+ members to build an AI creative platform using LLMs, NLP, and Computer Vision. Pitch successfully attracted an international investment proposal from Ireland.",
      visualGradient: "radial-gradient(ellipse 90% 80% at 50% 0%, rgba(238, 240, 242, 0.16) 0%, rgba(11, 12, 15, 0.98) 75%)",
      badge: "Ireland Investment Deal",
    },
    {
      num: "02",
      tag: "Enterprise Impact",
      title: "₹1 Crore Turnover Platform",
      desc: "As a freelance full-stack engineer, architected and delivered an end-to-end scalable enterprise platform (React, Spring Boot, SQL, REST APIs), managing the entire SDLC to production.",
      visualGradient: "radial-gradient(ellipse 90% 80% at 50% 0%, rgba(238, 240, 242, 0.14) 0%, rgba(11, 12, 15, 0.98) 75%)",
      badge: "₹1 Cr Annual Impact",
    },
    {
      num: "03",
      tag: "Academic & Certifications",
      title: "KL University Distinction & Cloud Certifications",
      desc: "Pursuing B.Tech in AI & Data Science with an 8.64/10 CGPA. Certified in Oracle Cloud Infrastructure 2025 and Cambridge English Certified for professional excellence.",
      visualGradient: "radial-gradient(ellipse 90% 80% at 50% 0%, rgba(238, 240, 242, 0.12) 0%, rgba(11, 12, 15, 0.98) 75%)",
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
                      background: 'rgba(238, 240, 242, 0.07)',
                      backdropFilter: 'blur(10px)',
                      padding: '8px 18px',
                      borderRadius: '999px',
                      color: '#eef0f2',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: '500',
                      fontSize: '12px',
                      letterSpacing: '0.06em',
                      border: '1px solid rgba(238, 240, 242, 0.22)',
                      boxShadow: '0 0 24px rgba(238, 240, 242, 0.08)',
                    }}
                  >
                    {item.num} &middot; {item.badge}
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
                    color: 'var(--text-primary)',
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
