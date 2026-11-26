import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, Sparkles, Layers, Info } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import CursorGrid from './CursorGrid';

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'AI & Full Stack', 'Computer Vision', 'AI Product Innovation', 'Fintech & Security'];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="projects-section cursor-grid-section">
      <div className="cursor-grid-bg" aria-hidden="true">
        <CursorGrid />
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div className="section-header-center">
          <h2>Built for every domain</h2>
          <p>
            Explore high-impact projects bridging advanced AI algorithms, real-time computer vision, and resilient full-stack systems.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="filter-pills-row">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 2x2 Projects Bento Grid (Matching Demo Image Cards) */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => onSelectProject(project)}
            >
              {/* Card Background Gradient Artwork */}
              <div
                className="project-bg-visual"
                style={{ background: project.visualGradient }}
              />

              {/* Overlay Gradient */}
              <div className="project-overlay" />

              {/* Project Card Content */}
              <div className="project-content">
                <span className="project-category-badge">
                  <Sparkles size={13} />
                  <span>{project.category}</span>
                </span>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.shortDesc}</p>

                {/* Tech Stack Tags */}
                <div className="project-tags">
                  {project.stack.slice(0, 4).map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="project-tag">+{project.stack.length - 4} more</span>
                  )}
                </div>

                {/* Card Actions */}
                <div className="project-card-actions" onClick={(e) => e.stopPropagation()}>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-project-action btn-project-live"
                      title="Open Live Application"
                    >
                      <ExternalLink size={13} />
                      <span>Live Demo</span>
                    </a>
                  )}

                  <button
                    className="btn-project-action"
                    onClick={() => onSelectProject(project)}
                    title="View System Architecture"
                  >
                    <span>Architecture</span>
                    <ArrowUpRight size={13} />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-project-icon"
                    title="View Source on GitHub"
                  >
                    <GithubIcon size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
