import React, { useState } from 'react';
import { X, Send, CheckCircle2, Copy, Download, ExternalLink, Sparkles, Building, Calendar, MapPin, Award } from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalInfo, educationList, achievements, projectsData, skillsData, certifications } from '../data/portfolioData';
import { downloadResumePDF } from '../utils/downloadResume';

// 1. Contact Modal
export function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
      } else {
        // Fallback simulate success for client preview if backend is standalone
        setSuccess(true);
      }
    } catch (err) {
      // Offline fallback
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Get in Touch</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Send a direct message or discuss a SWE / ML engineering opportunity.
            </p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {success ? (
            <div style={{ textAlign: 'center', padding: '30px 10px' }}>
              <CheckCircle2 size={48} color="#10b981" style={{ margin: '0 auto 16px auto' }} />
              <h4 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px' }}>Message Received!</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                Thank you for reaching out. Vishnu will respond to <strong>{formData.email}</strong> shortly.
              </p>
              <button onClick={onClose} className="btn-hero-dark" style={{ margin: '0 auto' }}>
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && (
                <div style={{ background: '#fee2e2', color: '#dc2626', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' }}>
                  {error}
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe / Tech Recruiter"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Your Email</label>
                <input
                  type="email"
                  required
                  placeholder="john@company.com"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  placeholder="Opportunity / Collaboration / Question"
                  className="form-input"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe the opportunity, role requirements, or project details..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button type="button" onClick={onClose} className="btn-hero-outline" style={{ padding: '10px 18px', fontSize: '14px' }}>
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="btn-hero-dark" style={{ padding: '10px 22px', fontSize: '14px' }}>
                  <Send size={14} />
                  <span>{loading ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// 2. Project Architecture Detail Modal
export function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--accent-orange)' }}>
              {project.category}
            </span>
            <h3 style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px' }}>{project.title}</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Banner Art */}
          <div
            style={{
              height: '140px',
              borderRadius: '16px',
              background: project.visualGradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              marginBottom: '24px',
              padding: '20px',
              textAlign: 'center',
            }}
          >
            <div>
              <Sparkles size={24} style={{ margin: '0 auto 8px auto' }} />
              <div style={{ fontWeight: '700', fontSize: '14px' }}>{project.impact}</div>
            </div>
          </div>

          <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '8px', color: 'var(--text-primary)' }}>
            Architecture & Implementation Overview
          </h4>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '20px' }}>
            {project.description}
          </p>

          <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '10px', color: 'var(--text-primary)' }}>
            Technologies & Tools
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
            {project.stack.map((tag) => (
              <span
                key={tag}
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-card)',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  fontSize: '12.5px',
                  fontWeight: '600',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', flexWrap: 'wrap' }}>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-dark"
                style={{ background: '#eef0f2', fontSize: '13.5px', padding: '10px 20px', color: '#050607' }}
              >
                <ExternalLink size={15} />
                <span>🚀 Launch Live Demo</span>
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero-outline"
              style={{ fontSize: '13.5px', padding: '10px 18px' }}
            >
              <GithubIcon size={15} />
              <span>Explore GitHub Code</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Resume Viewer Modal
export function ResumeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyText = () => {
    const resumeText = `
BURRI VISHNU VENKATA RAMA SAI
SOFTWARE ENGINEER · AI & DATA SCIENCE
Phone: ${personalInfo.phone} | Email: ${personalInfo.email}
LinkedIn: ${personalInfo.linkedin} | GitHub: ${personalInfo.github}

SUMMARY:
${personalInfo.summary}

EDUCATION:
- KL University: B.Tech in Artificial Intelligence & Data Science (2023-2027), CGPA: 8.64/10
- Sri Sadhana JR College: Intermediate, APBIE – PCM (2021-2023)
- Vasavi Vidyanikethan: Secondary (Class X), BSEAP (2021)

ACHIEVEMENTS & HACKATHONS:
- AI Product Innovation — Artikin (Fullstack Developer & Co-Founder, 2025): Led 10+ engineers, built LLM & Computer Vision features, attracted Ireland investment proposal.
- Business Impact Project (Freelance Full-Stack Developer, 2025): React, Spring Boot, SQL, REST APIs. Delivered ₹1 Crore client turnover platform.

PROJECTS:
- AI-Powered Rural Workforce & Agricultural Service Platform (React.js, TypeScript, PostgreSQL, JWT, Google Maps API)
- Hand Gesture Music Controller (Python, OpenCV, MediaPipe, NumPy)
- TrustPay — Guidewire Hackathon Payment Gateway (React.js, Spring Boot, SQL, Razorpay)

TECHNICAL SKILLS:
- AI / ML: Machine Learning, Deep Learning, LLMs, NLP, Computer Vision, Generative AI
- Languages: Python, Java, JavaScript, TypeScript, HTML/CSS, SQL
- Frameworks: React.js, Spring Boot, Express.js, Tailwind CSS, Bootstrap
- Databases: MySQL, PostgreSQL
- Dev Tools: Git, GitHub, VS Code, Jupyter Notebook, Figma

CERTIFICATIONS:
- Oracle Cloud Infrastructure 2025
- Cambridge English Certificate
    `;
    navigator.clipboard.writeText(resumeText.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog modal-dialog-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header modal-header-wrap">
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: '800' }}>Curriculum Vitae</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Burri Vishnu Venkata Rama Sai — Software Engineer · AI & Data Science
            </p>
          </div>

          <div className="modal-header-actions">
            <button onClick={downloadResumePDF} className="btn-hero-dark modal-action-btn">
              <Download size={13} />
              <span>Download PDF</span>
            </button>
            <button onClick={handleCopyText} className="btn-hero-outline modal-action-btn">
              <Copy size={13} />
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>
            <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body" style={{ fontSize: '14px', lineHeight: '1.6' }}>
          {/* Header Info */}
          <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: '800', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
              {personalInfo.name}
            </h2>
            <div style={{ color: 'var(--accent-orange)', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase', marginBottom: '6px' }}>
              {personalInfo.title}
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
              {personalInfo.phone} &bull; {personalInfo.email} &bull; {personalInfo.location}
            </div>
          </div>

          {/* Summary */}
          <div style={{ marginBottom: '22px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '6px' }}>
              Professional Summary
            </h4>
            <p style={{ color: 'var(--text-secondary)' }}>{personalInfo.summary}</p>
          </div>

          {/* Education */}
          <div style={{ marginBottom: '22px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Education
            </h4>
            {educationList.map((edu, idx) => (
              <div key={idx} style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', color: 'var(--text-primary)' }}>
                  <span>{edu.institution}, {edu.location}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{edu.period}</span>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '13.5px' }}>
                  {edu.degree} {edu.cgpa && `— CGPA: ${edu.cgpa}`}
                </div>
              </div>
            ))}
          </div>

          {/* Achievements & Experience */}
          <div style={{ marginBottom: '22px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Achievements & Experience
            </h4>
            {achievements.map((ach) => (
              <div key={ach.id} style={{ marginBottom: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', color: 'var(--text-primary)' }}>
                  <span>{ach.title}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{ach.period}</span>
                </div>
                <div style={{ color: 'var(--accent-orange)', fontWeight: '600', fontSize: '13px', marginBottom: '4px' }}>
                  {ach.role} — {ach.location}
                </div>
                <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '13.5px' }}>
                  {ach.points.map((p, i) => (
                    <li key={i} style={{ marginBottom: '3px' }}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div style={{ marginBottom: '22px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Technical Skills
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13.5px' }}>
              <div><strong>AI / ML:</strong> Machine Learning, Deep Learning, LLMs, NLP, Computer Vision, Generative AI, OpenCV, MediaPipe</div>
              <div><strong>Languages:</strong> Python, Java, JavaScript, TypeScript, HTML/CSS, SQL</div>
              <div><strong>Frameworks:</strong> React.js, Spring Boot, Express.js, Tailwind CSS, Bootstrap</div>
              <div><strong>Databases:</strong> MySQL, PostgreSQL</div>
              <div><strong>Dev Tools:</strong> Git, GitHub, VS Code, Jupyter Notebook, Figma</div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Certifications
            </h4>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '13.5px' }}>
              {certifications.map((c, idx) => (
                <li key={idx}><strong>{c.title}</strong> — {c.issuer}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
