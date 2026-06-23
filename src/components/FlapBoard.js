import React from 'react';
import './FlapBoard.css';

export default function FlapBoard({ champion, runnersUp }) {
  if (!champion) return null;

  return (
    <div className="flapboard rise-in">
      <div className="flap-eyebrow">
        <span className="flap-eyebrow-dot" />
        Strongest currency right now — by value per unit in USD
      </div>

      <div className="flap-hero">
        <div className="flap-flag">{champion.flag}</div>
        <div className="flap-main">
          <div className="flap-code-row">
            <span className="flap-code">{champion.code}</span>
            <span className="flap-name">{champion.name}</span>
          </div>
          <div className="flap-value">
            <span className="flap-currency-sign">$</span>
            {champion.valueInUSD.toLocaleString(undefined, { maximumFractionDigits: 4, minimumFractionDigits: 2 })}
            <span className="flap-per"> / 1 {champion.code}</span>
          </div>
          <div className="flap-rate">
            1 USD&nbsp;=&nbsp;{champion.usdRate.toLocaleString(undefined, { maximumFractionDigits: 6 })}&nbsp;{champion.code}
          </div>
        </div>
        <div className="flap-rank-tag">№1</div>
      </div>

      {runnersUp?.length > 0 && (
        <div className="flap-runners">
          {runnersUp.map((c, i) => (
            <div key={c.code} className="flap-runner">
              <span className="runner-rank">№{i + 2}</span>
              <span className="runner-flag">{c.flag}</span>
              <span className="runner-code">{c.code}</span>
              <span className="runner-value mono">${c.valueInUSD.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
