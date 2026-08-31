import React from 'react';
import { Brain, Code, Server, Database, Wrench, Award, CheckCircle2 } from 'lucide-react';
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
        <div className="section-header-center">
          <h2>Technical Architecture & Stack</h2>
          <p>
            Proficiencies across deep learning, scalable microservices, relational databases, and enterprise cloud tooling.
          </p>
        </div>

        {/* Skills Grid */}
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

        {/* Certifications Row */}
        <div style={{ marginTop: '36px', textAlign: 'center' }}>
          <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#111113' }}>
            Verified Industry Certifications
          </h4>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                style={{
                  background: '#ffffff',
                  border: '1px solid var(--border-card)',
                  borderRadius: '999px',
                  padding: '8px 20px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Award size={16} color="#f06a38" />
                <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#111113' }}>
                  {cert.title}
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                  ({cert.issuer})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
