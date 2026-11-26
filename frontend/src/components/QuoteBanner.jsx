import React from 'react';
import { personalInfo } from '../data/portfolioData';

export default function QuoteBanner() {
  return (
    <section className="quote-banner-section">
      <div className="container">
        <div className="quote-banner-wrap">
          <blockquote className="quote-headline">
            &ldquo;Engineering with true ownership means not just writing code, 
            but building intelligent systems that liberate users from friction and 
            unlock scalable business value.&rdquo;
          </blockquote>

          <div className="quote-author-pill">
            <div className="author-avatar">BV</div>
            <div className="author-info">
              <div className="author-name">{personalInfo.name}</div>
              <div className="author-role">Co-Founder @ Artikin · AI &amp; Software Engineer</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
