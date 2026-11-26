import React, { useState } from 'react';
import { Brain, Code, Server, Database, Wrench, Award, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { skillsData, certifications } from '../data/portfolioData';

export default function SkillsMatrix() {
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [activeSkill, setActiveSkill] = useState(null);

  const getIcon = (iconName, size = 15) => {
    switch (iconName) {
      case 'Brain': return <Brain size={size} />;
      case 'Code': return <Code size={size} />;
      case 'Server': return <Server size={size} />;
      case 'Database': return <Database size={size} />;
      default: return <Wrench size={size} />;
    }
  };

  const visibleGroups =
    selectedDomain === 'All'
      ? skillsData
      : skillsData.filter((g) => g.category === selectedDomain);

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header-center">
          <h2>Stack &amp; Core Capabilities</h2>
          <p>
            Click any technology to inspect its production role, or filter by architecture layer.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="filter-pills-row" role="tablist" aria-label="Filter tech stack">
          <button
            role="tab"
            aria-selected={selectedDomain === 'All'}
            className={`filter-pill ${selectedDomain === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedDomain('All')}
          >
            All Layers
          </button>
          {skillsData.map((group) => (
            <button
              key={group.category}
              role="tab"
              aria-selected={selectedDomain === group.category}
              className={`filter-pill ${selectedDomain === group.category ? 'active' : ''}`}
              onClick={() => setSelectedDomain(group.category)}
            >
              {group.category}
            </button>
          ))}
        </div>

        {/* Luminous Orbital Bento Matrix */}
        <div className={`orb-stack-grid ${selectedDomain !== 'All' ? 'orb-stack-grid--single' : ''}`}>
          {visibleGroups.map((group) => {
            const items = group.items || [];
            const globalIdx = skillsData.findIndex((g) => g.category === group.category);
            return (
              <div key={group.category} className="orb-domain-card">
                {/* Luminous top beam */}
                <div className="orb-domain-beam" aria-hidden="true" />

                <div className="orb-domain-head">
                  <div className="orb-domain-title-wrap">
                    <span className="orb-domain-num">0{globalIdx + 1}</span>
                    <span className="orb-domain-icon">{getIcon(group.icon, 16)}</span>
                    <h3 className="orb-domain-title">{group.category}</h3>
                  </div>
                  <span className="orb-domain-count">{items.length}</span>
                </div>

                {/* Interactive Skill Nodes */}
                <div className="orb-skill-list">
                  {items.map((item) => {
                    const isOpen = activeSkill === `${group.category}-${item.name}`;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        className={`orb-skill-row ${isOpen ? 'is-open' : ''}`}
                        onClick={() =>
                          setActiveSkill(isOpen ? null : `${group.category}-${item.name}`)
                        }
                      >
                        <div className="orb-skill-main">
                          <span className="orb-skill-name">{item.name}</span>
                          <span className="orb-skill-level">{item.level}</span>
                        </div>

                        {isOpen && (
                          <div className="orb-skill-detail">
                            <p className="orb-skill-highlight">{item.highlight}</p>
                            {item.projects && item.projects.length > 0 && (
                              <div className="orb-skill-projects">
                                {item.projects.map((p) => (
                                  <span key={p} className="orb-proj-tag">
                                    <ArrowUpRight size={10} />
                                    {p}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Verified Industry Certifications Row */}
        <div className="certifications-banner-wrap">
          <h4 className="cert-section-title">
            <ShieldCheck size={16} color="#eef0f2" />
            <span>Verified Industry Certifications &amp; Credentials</span>
          </h4>

          <div className="cert-pills-row">
            {certifications.map((cert, idx) => (
              <div key={idx} className="cert-capsule-badge">
                <div className="cert-badge-seal">
                  <Award size={15} color="#eef0f2" />
                </div>
                <div className="cert-badge-texts">
                  <span className="cert-badge-name">
                    {cert.shortTitle || cert.title}
                  </span>
                  <span className="cert-badge-issuer">
                    {cert.issuer} &middot; {cert.year}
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
