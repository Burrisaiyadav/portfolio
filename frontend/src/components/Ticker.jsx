import React from 'react';
import { techTicker } from '../data/portfolioData';

export default function Ticker() {
  const items = [...techTicker, ...techTicker]; // Duplicate for seamless continuous loop

  return (
    <div className="ticker-section" aria-hidden="true">
      <div className="ticker-track">
        {items.map((item, index) => (
          <div key={index} className="ticker-item">
            <span className="ticker-dot"></span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
