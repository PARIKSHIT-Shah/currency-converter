import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { fetchLiveRates, rankStrongest } from '../utils/rates';

const Ctx = createContext(null);
const STORAGE_KEY = 'ledger-watchlist-v1';

const DEFAULT_WATCHLIST = [
  { id: 'w1', from: 'USD', to: 'INR', note: 'Check before wiring rent', done: false, createdAt: Date.now() - 90000000 },
  { id: 'w2', from: 'EUR', to: 'GBP', note: '', done: false, createdAt: Date.now() - 50000000 },
  { id: 'w3', from: 'USD', to: 'JPY', note: 'Watching for trip in spring', done: true, createdAt: Date.now() - 20000000 },
];

function loadWatchlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return DEFAULT_WATCHLIST;
}

export function RatesProvider({ children }) {
  const [rates, setRates]         = useState(null);
  const [live, setLive]           = useState(false);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [loading, setLoading]     = useState(true);
  const [watchlist, setWatchlist] = useState(loadWatchlist);
  const [toast, setToast]         = useState(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2400); };

  const refresh = useCallback(async () => {
    setLoading(true);
    const r = await fetchLiveRates();
    setRates(r.rates);
    setLive(r.live);
    setUpdatedAt(r.updatedAt);
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); const t = setInterval(refresh, 5 * 60 * 1000); return () => clearInterval(t); }, [refresh]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist)); }, [watchlist]);

  const strongest = rates ? rankStrongest(rates) : [];

  const addEntry = (entry) => {
    setWatchlist(prev => [{ id: `w${Date.now()}`, done: false, createdAt: Date.now(), note: '', ...entry }, ...prev]);
    showToast('Added to watchlist');
  };
  const toggleEntry = (id) => setWatchlist(prev => prev.map(w => w.id === id ? { ...w, done: !w.done } : w));
  const deleteEntry  = (id) => { setWatchlist(prev => prev.filter(w => w.id !== id)); showToast('Removed'); };
  const updateEntry  = (id, patch) => setWatchlist(prev => prev.map(w => w.id === id ? { ...w, ...patch } : w));

  return (
    <Ctx.Provider value={{
      rates, live, updatedAt, loading, refresh,
      strongest, watchlist, addEntry, toggleEntry, deleteEntry, updateEntry,
      toast,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useRates = () => useContext(Ctx);
