import React from 'react';
import {
  Smartphone,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  DownloadCloud,
} from 'lucide-react';
import { GooglePlayIcon, AppleStoreIcon } from './Icons';
import { deployedApps } from '../data/portfolioData';
import CursorGrid from './CursorGrid';

export default function AppStoreShowcase() {
  return (
    <section id="mobile-apps" className="mobile-apps-section cursor-grid-section">
      <div className="cursor-grid-bg" aria-hidden="true">
        <CursorGrid />
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div className="section-header-center">
          <h2>Play Store & App Store Deployments</h2>
          <p>
            Cross-platform mobile applications engineered and deployed across the Google Play Store and Apple App Store.
          </p>
        </div>

        {/* 2-Card Bento Grid */}
        <div className="mobile-apps-grid">
          {deployedApps.map((app) => {
            const isLive = app.status === 'LIVE';
            return (
              <div
                key={app.id}
                className={`mobile-app-card ${isLive ? 'card-emerald-glow' : 'card-orange-glow'}`}
              >
                {/* Background visual streak & gradient overlay */}
                <div
                  className="mobile-app-bg"
                  style={{ background: app.gradient }}
                />
                <div className="mobile-app-overlay" />

                {/* Card Content */}
                <div className="mobile-app-content">
                  {/* Top Status Bar */}
                  <div className="mobile-app-topbar">
                    <div
                      className={`app-status-badge ${isLive ? 'status-live' : 'status-review'}`}
                    >
                      <span className={`status-dot-pulse ${isLive ? 'dot-live' : 'dot-review'}`} />
                      <span>{app.statusLabel}</span>
                    </div>
                  </div>

                  {/* App Title & Category */}
                  <div className="mobile-app-header">
                    <span className="app-category-label">{app.category}</span>
                    <h3 className="app-title">{app.title}</h3>
                    <p className="app-tagline">{app.tagline}</p>
                  </div>

                  {/* Detailed Description */}
                  <p className="app-description">{app.description}</p>

                  {/* Highlights Grid */}
                  <div className="app-highlights-list">
                    {app.highlights.map((h, i) => (
                      <div key={i} className="app-highlight-item">
                        <CheckCircle2
                          size={14}
                          color="#eef0f2"
                          className="highlight-check"
                        />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="app-stack-chips">
                    {app.stack.map((tech) => (
                      <span key={tech} className="app-stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Store Actions Row */}
                  <div className="app-store-actions">
                    {app.stores.map((store, idx) => {
                      const isGoogle = store.platform.includes('Google') || store.platform.includes('Play');
                      const isApple = store.platform.includes('Apple') || store.platform.includes('App');

                      return (
                        <a
                          key={idx}
                          href={store.url}
                          target={store.url !== '#' ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className={`btn-store-action ${store.isLive ? 'store-live' : 'store-review'}`}
                          onClick={(e) => {
                            if (store.url === '#') e.preventDefault();
                          }}
                        >
                          {isGoogle && (
                            <GooglePlayIcon size={20} className="store-icon" />
                          )}
                          {isApple && (
                            <AppleStoreIcon size={20} className="store-icon" />
                          )}

                          <div className="store-btn-text">
                            <span className="store-badge-subtitle">
                              {store.badge}
                            </span>
                            <span className="store-badge-title">
                              {store.status}
                            </span>
                          </div>

                          {store.isLive ? (
                            <ArrowUpRight size={14} className="store-action-arrow" />
                          ) : (
                            <Clock size={14} className="store-action-clock" />
                          )}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Engineering Highlights Bar */}
        <div className="mobile-release-footer-bar">
          <div className="release-protocol-item">
            <div className="protocol-icon" style={{ background: 'rgba(238, 240, 242, 0.08)', color: '#eef0f2', border: '1px solid rgba(238, 240, 242, 0.16)' }}>
              <Smartphone size={18} />
            </div>
            <div>
              <h5>Native &amp; Cross-Platform</h5>
              <p>React Native, TypeScript, and high-performance native modules</p>
            </div>
          </div>

          <div className="release-protocol-item">
            <div className="protocol-icon" style={{ background: 'rgba(238, 240, 242, 0.08)', color: '#eef0f2', border: '1px solid rgba(238, 240, 242, 0.16)' }}>
              <ShieldCheck size={18} />
            </div>
            <div>
              <h5>Keystore &amp; Play Integrity</h5>
              <p>Cryptographic AAB signing &amp; Play Integrity verification</p>
            </div>
          </div>

          <div className="release-protocol-item">
            <div className="protocol-icon" style={{ background: 'rgba(238, 240, 242, 0.08)', color: '#eef0f2', border: '1px solid rgba(238, 240, 242, 0.16)' }}>
              <DownloadCloud size={18} />
            </div>
            <div>
              <h5>Dual-Store Release Automation</h5>
              <p>Automated build pipelines and store policy compliance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

