import React, { useState, useMemo } from 'react';
import { useRates } from '../context/RatesContext';
import { CURRENCY_META, convert } from '../utils/rates';
import './Converter.css';

const CODES = Object.keys(CURRENCY_META);

export default function Converter() {
  const { rates, addEntry } = useRates();
  const [amount, setAmount] = useState('100');
  const [from, setFrom]     = useState('USD');
  const [to, setTo]         = useState('EUR');

  const result = useMemo(() => {
    const n = parseFloat(amount);
    if (!rates || isNaN(n)) return null;
    return convert(n, from, to, rates);
  }, [amount, from, to, rates]);

  const unitRate = useMemo(() => {
    if (!rates) return null;
    return convert(1, from, to, rates);
  }, [from, to, rates]);

  const swap = () => { setFrom(to); setTo(from); };

  const trackThis = () => addEntry({ from, to, note: '' });

  return (
    <div className="page converter-page">
      <div className="wl-header">
        <h1>Convert</h1>
        <p className="wl-sub">Quick conversion using today's rates. Add the pair to your watchlist to keep an eye on it.</p>
      </div>

      <div className="conv-card card">
        <div className="conv-row">
          <div className="conv-field">
            <label>Amount</label>
            <input
              className="conv-amount"
              type="number"
              inputMode="decimal"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="0"
            />
          </div>
          <div className="conv-field">
            <label>From</label>
            <select value={from} onChange={e => setFrom(e.target.value)}>
              {CODES.map(c => <option key={c} value={c}>{CURRENCY_META[c].flag} {c}</option>)}
            </select>
          </div>

          <button className="conv-swap" onClick={swap} title="Swap currencies">⇄</button>

          <div className="conv-field">
            <label>To</label>
            <select value={to} onChange={e => setTo(e.target.value)}>
              {CODES.map(c => <option key={c} value={c}>{CURRENCY_META[c].flag} {c}</option>)}
            </select>
          </div>
        </div>

        <div className="conv-result">
          {result !== null ? (
            <>
              <span className="conv-result-amount serif">
                {result.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </span>
              <span className="conv-result-code">{to}</span>
            </>
          ) : (
            <span className="conv-result-placeholder">Enter an amount</span>
          )}
        </div>

        {unitRate !== null && (
          <div className="conv-unit-rate mono">
            1 {from} = {unitRate.toLocaleString(undefined, { maximumFractionDigits: 6 })} {to}
          </div>
        )}

        <button className="conv-track-btn" onClick={trackThis}>+ Add {from} → {to} to watchlist</button>
      </div>

      <div className="conv-hint">
        Rates refresh automatically every five minutes from the live market feed.
      </div>
    </div>
  );
}
