import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RatesProvider } from './context/RatesContext';
import Shell from './components/Shell';
import Dashboard from './pages/Dashboard';
import Watchlist from './pages/Watchlist';
import Converter from './pages/Converter';

export default function App() {
  return (
    <RatesProvider>
      <BrowserRouter>
        <Shell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/watchlist" element={<Watchlist />} />
            <Route path="/converter" element={<Converter />} />
          </Routes>
        </Shell>
      </BrowserRouter>
    </RatesProvider>
  );
}
