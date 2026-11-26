import React, { useState } from 'react';
import { Cpu, Sparkles, Layers, Activity, ShieldCheck, Zap } from 'lucide-react';
import WaveArcs from './WaveArcs';

export default function CreativeIntelligence() {
  const [toggleActive, setToggleActive] = useState(true);

  return (
    <section id="intelligence" className="creative-intel-section">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="creative-intel-container">
          {/* Central Title with full-width WaveArcs line running right between Creative & Intelligence */}
          <div className="creative-intel-center-title">
            <div className="creative-intel-wave-bg" aria-hidden="true">
              <WaveArcs />
            </div>
            <h2 className="creative-intel-heading">
              <span className="creative-line-top">Creative</span>
              <span className="creative-line-bottom">Intelligence</span>
            </h2>
          </div>

          {/* Floating Card 1 (Top-Left): Model Inference & Low Latency */}
          <div className="float-card float-card-top-left">
            <div className="float-card-header">
              <span className="float-card-title">Inference Engine</span>
              <div 
                onClick={() => setToggleActive(!toggleActive)}
                style={{
                  width: '34px',
                  height: '18px',
                  borderRadius: '999px',
                  background: toggleActive ? 'rgba(238, 240, 242, 0.9)' : 'rgba(238, 240, 242, 0.2)',
                  padding: '2px',
                  cursor: 'pointer',
                  transition: '0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: toggleActive ? 'flex-end' : 'flex-start',
                  boxShadow: toggleActive ? '0 0 12px rgba(238, 240, 242, 0.45)' : 'none'
                }}
              >
                <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: toggleActive ? '#050607' : '#eef0f2' }} />
              </div>
            </div>
            <div className="float-metric">&lt; 15ms</div>
            <p className="float-card-desc">MediaPipe 3D Landmark & OpenCV Real-Time Stream</p>
          </div>

          {/* Floating Card 2 (Top-Right): Artikin Creative Platform */}
          <div className="float-card float-card-top-right">
            <div className="float-card-header">
              <span className="float-card-title">Artikin AI Platform</span>
              <span className="float-card-badge">
                Co-Founder
              </span>
            </div>
            <div className="float-metric">Ireland Deal</div>
            <p className="float-card-desc">Attracted international investment proposal with GenAI creator tools.</p>
          </div>

          {/* Floating Card 3 (Bottom-Left): ₹1 Crore SDLC Freelance Platform */}
          <div className="float-card float-card-bottom-left">
            <div className="float-card-header">
              <span className="float-card-title">Enterprise Scale</span>
              <span className="float-card-badge">
                Production
              </span>
            </div>
            <div className="float-metric">₹1 Crore</div>
            <p className="float-card-desc">Annual client turnover generated via end-to-end full-stack platform.</p>
          </div>

          {/* Floating Card 4 (Bottom-Right): Full-Stack & Spring Boot */}
          <div className="float-card float-card-bottom-right">
            <div className="float-card-header">
              <span className="float-card-title">Architecture</span>
              <span className="float-card-badge">Guidewire</span>
            </div>
            <div className="float-metric">Zero-Loss</div>
            <p className="float-card-desc">Fault-tolerant Spring Boot payment ledger & tokenized auth.</p>
          </div>
        </div>

        {/* Editorial Manifesto Quote */}
        <div className="manifesto-wrap">
          <p className="manifesto-text">
            As intelligent agents and AI models expand across the enterprise, the need for a 
            <span className="manifesto-highlight"> singular, robust engineering foundation</span> has never been more critical. 
            I bridge breakthrough AI research with production-grade full-stack systems.
          </p>
        </div>
      </div>
    </section>
  );
}
