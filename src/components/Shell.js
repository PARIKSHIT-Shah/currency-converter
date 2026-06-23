import React from 'react';
import { NavLink } from 'react-router-dom';
import { useRates } from '../context/RatesContext';
import './Shell.css';

export default function Shell({ children }) {
  const { live, updatedAt, toast } = useRates();

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">§</span>
          <div className="brand-text">
            <span className="brand-name">Ledger</span>
            <span className="brand-sub">currency converter/watchlist</span>
          </div>
        </div>

        <nav className="topnav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'tlink active' : 'tlink'}>Board</NavLink>
          <NavLink to="/watchlist" className={({ isActive }) => isActive ? 'tlink active' : 'tlink'}>Watchlist</NavLink>
          <NavLink to="/converter" className={({ isActive }) => isActive ? 'tlink active' : 'tlink'}>Convert</NavLink>
        </nav>

        <div className="live-pill">
          <span className={`dot ${live ? 'on' : 'off'}`} />
          {live ? 'Live rates' : 'Offline rates'}
          {updatedAt && <span className="live-time">· {updatedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>}
        </div>
      </header>

      <main className="shell-body">{children}</main>

      {toast && <div className="toast rise-in">{toast}</div>}
    </div>
  );
}
