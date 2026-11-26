import React, { useState } from 'react';
import { Sparkles, RefreshCw, CheckCircle2, ShieldCheck, Zap, Eye, Cpu, Database, Cloud, ArrowRight } from 'lucide-react';

export default function FoundationBento() {
  const [activeTab, setActiveTab] = useState('match');
  const [simStep, setSimStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const runSimulation = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setSimStep((prev) => (prev + 1) % 3);
      setIsProcessing(false);
    }, 450);
  };

  return (
    <section id="foundation" className="foundation-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header-center">
          <h2>The intelligent foundation for your products</h2>
          <p>
            Architected for concurrency, sub-15ms computer vision pipelines, and cryptographic fintech ledger security.
          </p>
        </div>

        {/* 2-Column Bento Grid */}
        <div className="foundation-grid">
          {/* Left Column: Interactive Simulation Card */}
          <div className="foundation-demo-card">
            {/* Simulation Tabs */}
            <div className="sim-nav-tabs">
              <button
                className={`sim-tab-btn ${activeTab === 'match' ? 'active' : ''}`}
                onClick={() => { setActiveTab('match'); setSimStep(0); }}
              >
                AI Job Matcher
              </button>
              <button
                className={`sim-tab-btn ${activeTab === 'gesture' ? 'active' : ''}`}
                onClick={() => { setActiveTab('gesture'); setSimStep(0); }}
              >
                Vision Landmarks
              </button>
              <button
                className={`sim-tab-btn ${activeTab === 'payment' ? 'active' : ''}`}
                onClick={() => { setActiveTab('payment'); setSimStep(0); }}
              >
                Ledger Security
              </button>
            </div>

            {/* Simulation Screen Display */}
            <div className="sim-display-screen">
              <div className="sim-header">
                <span className="sim-title">
                  {activeTab === 'match' && 'Dinasari Geospatial Match Engine (GitHub: Dinasari-landingpage)'}
                  {activeTab === 'gesture' && 'MediaPipe & OpenCV 21-Keypoints (GitHub: Air-canvas)'}
                  {activeTab === 'payment' && 'TrustPay Razorpay HMAC Ledger (Guidewire Hackathon)'}
                </span>
                <span className="sim-status-tag">
                  {isProcessing ? 'COMPUTING...' : 'LIVE READY'}
                </span>
              </div>

              <div className="sim-body">
                {activeTab === 'match' && (
                  <div style={{ fontSize: '13px', lineHeight: '1.7', fontFamily: 'var(--font-mono)' }}>
                    <div style={{ color: 'rgba(238, 240, 242, 0.45)' }}>// PostgreSQL ST_DWithin Geospatial Query | 15km Radius</div>
                    <div style={{ color: 'rgba(238, 240, 242, 0.85)' }}>&gt; Incoming Job: Harvester Machinery Operator (Urgent)</div>
                    <div style={{ color: 'rgba(238, 240, 242, 0.7)' }}>
                      &gt; Matched: 4 Daily Workers in 4.2km | Confidence Score: 98.4%
                    </div>
                    <div style={{ color: '#eef0f2', marginTop: '6px' }}>
                      &gt; State: {['Worker Radius Queried', 'SMS Dispatch Initialized', 'Escrow Contract Created'][simStep]}
                    </div>
                  </div>
                )}

                {activeTab === 'gesture' && (
                  <div style={{ fontSize: '13px', lineHeight: '1.7', fontFamily: 'var(--font-mono)' }}>
                    <div style={{ color: 'rgba(238, 240, 242, 0.45)' }}>// MediaPipe Hands: 21 3D-Landmarks | OpenCV Frame Rate: 60 FPS</div>
                    <div style={{ color: 'rgba(238, 240, 242, 0.85)' }}>&gt; Index Tip (ID 8): [0.42, 0.65] | Thumb Tip (ID 4): [0.39, 0.61]</div>
                    <div style={{ color: 'rgba(238, 240, 242, 0.7)' }}>
                      &gt; Euclidean Dist: 0.048 &lt; Threshold -&gt; {['PINCH_GESTURE (Volume Gain +15%)', 'AIR_CANVAS_DRAW (Mode: Luminous)', 'PALM_OPEN (Track Play/Pause)'][simStep]}
                    </div>
                    <div style={{ color: '#eef0f2', marginTop: '6px' }}>
                      &gt; Pipeline Latency: 11.2 ms | 0 Frame Drops
                    </div>
                  </div>
                )}

                {activeTab === 'payment' && (
                  <div style={{ fontSize: '13px', lineHeight: '1.7', fontFamily: 'var(--font-mono)' }}>
                    <div style={{ color: 'rgba(238, 240, 242, 0.45)' }}>// Spring Boot REST Controller | Double-Entry SQL Ledger</div>
                    <div style={{ color: 'rgba(238, 240, 242, 0.85)' }}>&gt; Razorpay Payload: payload_9281a &lt;-&gt; Signature Validation</div>
                    <div style={{ color: 'rgba(238, 240, 242, 0.7)' }}>
                      &gt; Crypto: HMAC-SHA256 Verified | Zero-Loss Ledger Balanced
                    </div>
                    <div style={{ color: '#eef0f2', marginTop: '6px' }}>
                      &gt; Status: {['Signature Authenticated', 'SQL Transaction Committed', 'Order State Dispatched'][simStep]}
                    </div>
                  </div>
                )}
              </div>

              <button onClick={runSimulation} className="sim-interactive-btn" disabled={isProcessing}>
                <RefreshCw size={14} className={isProcessing ? 'spin-anim' : ''} />
                <span>{isProcessing ? 'Evaluating State...' : 'Trigger Real-Time Pipeline Step'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: 3 Pillars with Vertical Indicator */}
          <div className="foundation-info-col">
            <div className="foundation-pillars">
              <div className="pillar-item">
                <h3 className="pillar-title">Contextual Intelligence & AI/ML Systems</h3>
                <p className="pillar-desc">
                  Designing end-to-end AI pipelines using Large Language Models, NLP embeddings, computer vision with MediaPipe, and OpenCV to automate complex human tasks with sub-15ms execution.
                </p>
              </div>

              <div className="pillar-item">
                <h3 className="pillar-title">Full-Stack Scalability & Microservice Architecture</h3>
                <p className="pillar-desc">
                  Crafting resilient architectures with React, TypeScript, Spring Boot microservices, and PostgreSQL database schemas engineered for high concurrency, low latency, and rock-solid security.
                </p>
              </div>

              <div className="pillar-item">
                <h3 className="pillar-title">Turnkey Business Impact & SDLC Ownership</h3>
                <p className="pillar-desc">
                  Managing complete software lifecycles from architecture to production deployment — evidenced by co-founding Artikin (attracting Ireland funding interest) and generating ₹1 Crore client turnover.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: 3 Architecture KPI Bento Cards (Matching Website Theme) */}
        <div className="foundation-kpi-row" style={{ marginTop: '36px' }}>
          <div className="foundation-kpi-card">
            <div className="kpi-icon-wrap" style={{ color: '#eef0f2', background: 'rgba(238, 240, 242, 0.08)', border: '1px solid rgba(238, 240, 242, 0.16)' }}>
              <Eye size={20} />
            </div>
            <div className="kpi-content">
              <h4>&lt; 15ms Latency</h4>
              <p>60 FPS MediaPipe 21-landmark tracking with sub-12ms frame compute budget.</p>
            </div>
          </div>

          <div className="foundation-kpi-card">
            <div className="kpi-icon-wrap" style={{ color: '#eef0f2', background: 'rgba(238, 240, 242, 0.08)', border: '1px solid rgba(238, 240, 242, 0.16)' }}>
              <ShieldCheck size={20} />
            </div>
            <div className="kpi-content">
              <h4>Zero-Loss Security</h4>
              <p>Cryptographic HMAC-SHA256 signature verification &amp; double-entry SQL ledgers.</p>
            </div>
          </div>

          <div className="foundation-kpi-card">
            <div className="kpi-icon-wrap" style={{ color: '#eef0f2', background: 'rgba(238, 240, 242, 0.08)', border: '1px solid rgba(238, 240, 242, 0.16)' }}>
              <Cloud size={20} />
            </div>
            <div className="kpi-content">
              <h4>Oracle Cloud 2025</h4>
              <p>Certified foundations associate in Virtual Cloud Networks (VCN), compute &amp; IAM.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
