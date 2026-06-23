import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRates } from '../context/RatesContext';
import FlapBoard from '../components/FlapBoard';
import './Dashboard.css';

export default function Dashboard() {
  const { strongest, loading, watchlist, live } = useRates();

  const champion  = strongest[0];
  const runnersUp = strongest.slice(1, 4);
  const ledger    = strongest.slice(0, 12);

  const pendingTasks = useMemo(() => watchlist.filter(w => !w.done).slice(0, 4), [watchlist]);

  if (loading && strongest.length === 0) {
    return (
      <div className="page dash-loading">
        <div className="loading-ticker mono">Fetching today's rates…</div>
      </div>
    );
  }

  return (
    <div className="page dashboard">
      <FlapBoard champion={champion} runnersUp={runnersUp} />

      <div className="dash-grid">
        {/* Strength ledger — ranked list of all tracked currencies */}
        <section className="card ledger-card">
          <div className="card-head">
            <h2>Today's strength ledger</h2>
            <span className="card-head-note mono">{live ? 'updated live' : 'cached'}</span>
          </div>
          <div className="ledger-list">
            {ledger.map((c, i) => {
              const maxVal = ledger[0].valueInUSD;
              const pct = Math.max(4, (c.valueInUSD / maxVal) * 100);
              return (
                <div key={c.code} className="ledger-row">
                  <span className="lr-rank mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="lr-flag">{c.flag}</span>
                  <span className="lr-code">{c.code}</span>
                  <span className="lr-name">{c.name}</span>
                  <div className="lr-bar-track">
                    <div className="lr-bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="lr-val mono">${c.valueInUSD.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Watchlist preview */}
        <section className="card tasks-card">
          <div className="card-head">
            <h2>Open watch items</h2>
            <Link to="/watchlist" className="card-head-link">See all →</Link>
          </div>

          {pendingTasks.length === 0 ? (
            <div className="tasks-empty">
              <p>Nothing on watch right now.</p>
              <Link to="/watchlist" className="tasks-empty-cta">+ Add a pair to track</Link>
            </div>
          ) : (
            <div className="tasks-list">
              {pendingTasks.map(w => (
                <div key={w.id} className="task-preview-row">
                  <span className="task-pair mono">{w.from} → {w.to}</span>
                  {w.note && <span className="task-note">{w.note}</span>}
                </div>
              ))}
            </div>
          )}

          <Link to="/converter" className="dash-convert-cta">
            Open the converter →
          </Link>
        </section>
      </div>
    </div>
  );
}
