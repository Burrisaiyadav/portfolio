import React from 'react';
import { Brain, Code, Server, Database, Wrench, Award, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { skillsData, certifications } from '../data/portfolioData';

export default function SkillsMatrix() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Brain': return <Brain size={18} color="#f06a38" />;
      case 'Code': return <Code size={18} color="#10b981" />;
      case 'Server': return <Server size={18} color="#38bdf8" />;
      case 'Database': return <Database size={18} color="#a855f7" />;
      default: return <Wrench size={18} color="#eab308" />;
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header-center">
          <h2>Technical Architecture & Stack</h2>
          <p>
            Proficiencies across deep learning, scalable microservices, relational databases, and enterprise cloud tooling.
          </p>
        </div>

        {/* Skills 5-Card Grid */}
        <div className="skills-matrix-grid">
          {skillsData.map((category) => (
            <div key={category.category} className="skill-category-card">
              <h3 className="skill-cat-title">
                {getIcon(category.icon)}
                <span>{category.category}</span>
              </h3>

              <div className="skill-tags-wrap">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Verified Industry Certifications Row */}
        <div className="certifications-banner-wrap">
          <h4 className="cert-section-title">
            <ShieldCheck size={18} color="#f06a38" />
            <span>Verified Industry Certifications & Credentials</span>
          </h4>

          <div className="cert-pills-row">
            {certifications.map((cert, idx) => (
              <div key={idx} className="cert-capsule-badge">
                <div className="cert-badge-seal">
                  <Award size={16} color="#f06a38" />
                </div>
                <div className="cert-badge-texts">
                  <span className="cert-badge-name">
                    {cert.shortTitle || cert.title}
                  </span>
                  <span className="cert-badge-issuer">
                    ({cert.issuer} &bull; {cert.year})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
