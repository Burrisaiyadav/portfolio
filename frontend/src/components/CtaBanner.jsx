import React from 'react';
import { Send, FileText, ArrowRight, Sparkles, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { downloadResumePDF } from '../utils/downloadResume';

export default function CtaBanner({ onOpenContact, onOpenResume }) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-wrap">
          <div className="cta-badge">
            <Sparkles size={14} color="#f06a38" />
            <span>Ready to Build</span>
          </div>

          <h2 className="cta-title">
            Experience the future of <br />
            <span className="text-gradient-warm">intelligent engineering</span>
          </h2>

          <div className="cta-actions">
            <button onClick={onOpenContact} className="btn-hero-dark">
              <Send size={15} />
              <span>Start a Conversation</span>
            </button>

            <button onClick={downloadResumePDF} className="btn-hero-outline">
              <Download size={15} color="#f06a38" />
              <span>Download PDF Resume</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
