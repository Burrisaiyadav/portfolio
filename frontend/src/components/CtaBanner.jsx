import React from 'react';
import { Send, Download } from 'lucide-react';
import { downloadResumePDF } from '../utils/downloadResume';

export default function CtaBanner({ onOpenContact }) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-wrap">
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
              <Download size={15} color="#eef0f2" />
              <span>Download PDF Resume</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
