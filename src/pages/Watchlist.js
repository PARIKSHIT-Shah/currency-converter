import React, { useState, useMemo } from 'react';
import { useRates } from '../context/RatesContext';
import { CURRENCY_META, convert } from '../utils/rates';
import './Watchlist.css';

const CODES = Object.keys(CURRENCY_META);

export default function Watchlist() {
  const { watchlist, addEntry, toggleEntry, deleteEntry, rates } = useRates();
  const [from, setFrom] = useState('USD');
  const [to, setTo]     = useState('INR');
  const [note, setNote] = useState('');
  const [filter, setFilter] = useState('open'); // open | done | all

  const visible = useMemo(() => {
    if (filter === 'open') return watchlist.filter(w => !w.done);
    if (filter === 'done') return watchlist.filter(w => w.done);
    return watchlist;
  }, [watchlist, filter]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (from === to) return;
    addEntry({ from, to, note: note.trim() });
    setNote('');
  };

  const liveRate = (w) => {
    if (!rates) return null;
    return convert(1, w.from, w.to, rates);
  };

  const openCount = watchlist.filter(w => !w.done).length;
  const doneCount = watchlist.filter(w => w.done).length;

  return (
    <div className="page watchlist-page">
      <div className="wl-header">
        <h1>Watchlist</h1>
        <p className="wl-sub">Track the pairs you care about, like line items in a ledger. Check one off when you've acted on it.</p>
      </div>

      <form className="wl-add-form card" onSubmit={handleAdd}>
        <div className="wl-add-row">
          <div className="wl-field">
            <label>From</label>
            <select value={from} onChange={e => setFrom(e.target.value)}>
              {CODES.map(c => <option key={c} value={c}>{c} — {CURRENCY_META[c].name}</option>)}
            </select>
          </div>
          <div className="wl-arrow">→</div>
          <div className="wl-field">
            <label>To</label>
            <select value={to} onChange={e => setTo(e.target.value)}>
              {CODES.map(c => <option key={c} value={c}>{c} — {CURRENCY_META[c].name}</option>)}
            </select>
          </div>
          <div className="wl-field wl-field-note">
            <label>Note <span className="wl-optional">(optional)</span></label>
            <input placeholder="e.g. before the wire transfer" value={note} onChange={e => setNote(e.target.value)} />
          </div>
          <button type="submit" className="wl-add-btn" disabled={from === to}>+ Track pair</button>
        </div>
        {from === to && <div className="wl-warn">Pick two different currencies to track a meaningful pair.</div>}
      </form>

      <div className="wl-filters">
        <button className={filter === 'open' ? 'wf active' : 'wf'} onClick={() => setFilter('open')}>Open <span>{openCount}</span></button>
        <button className={filter === 'done' ? 'wf active' : 'wf'} onClick={() => setFilter('done')}>Done <span>{doneCount}</span></button>
        <button className={filter === 'all' ? 'wf active' : 'wf'} onClick={() => setFilter('all')}>All <span>{watchlist.length}</span></button>
      </div>

      <div className="wl-list">
        {visible.length === 0 && (
          <div className="wl-empty card">
            {filter === 'open' ? 'No open items — everything is checked off.' : filter === 'done' ? 'Nothing completed yet.' : 'Your watchlist is empty. Add a pair above.'}
          </div>
        )}

        {visible.map(w => {
          const rate = liveRate(w);
          return (
            <div key={w.id} className={`wl-row card ${w.done ? 'done' : ''}`}>
              <button className={`wl-check ${w.done ? 'checked' : ''}`} onClick={() => toggleEntry(w.id)} aria-label="Toggle done">
                {w.done && '✓'}
              </button>

              <div className="wl-row-main">
                <div className="wl-row-pair">
                  <span className="wl-flag">{CURRENCY_META[w.from]?.flag}</span>
                  <span className="wl-pair-code">{w.from}</span>
                  <span className="wl-pair-sep">→</span>
                  <span className="wl-flag">{CURRENCY_META[w.to]?.flag}</span>
                  <span className="wl-pair-code">{w.to}</span>
                </div>
                {w.note && <div className="wl-row-note">{w.note}</div>}
              </div>

              <div className="wl-row-rate mono">
                {rate !== null ? (
                  <>1 {w.from} = {rate.toLocaleString(undefined, { maximumFractionDigits: 4 })} {w.to}</>
                ) : '—'}
              </div>

              <button className="wl-delete" onClick={() => deleteEntry(w.id)} title="Remove">✕</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
