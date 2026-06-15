import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import PriceCard from './components/PriceCard';
import './index.css';

const DEFAULT_SYMBOLS = 'XAUUSD,BTCUSD';

function App() {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPrices = async (symbols) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/prices?symbols=${encodeURIComponent(symbols)}`);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setPrices(Array.isArray(data) ? data : [data]);
    } catch (err) {
      setError(err.message);
      setPrices([]);
    } finally {
      setLoading(false);
    }
  };

  // Load default pairs on mount
  useEffect(() => {
    fetchPrices(DEFAULT_SYMBOLS);
  }, []);

  const handleSearch = (query) => {
    fetchPrices(query);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo-row">
            <span className="logo-icon">📈</span>
            <span className="logo-text">PriceTracker</span>
          </div>
          <p className="header-sub">Real-time Gold &amp; Crypto prices, powered by Yahoo Finance</p>
        </div>
      </header>

      <main className="main">
        {/* Search */}
        <section className="search-section">
          <SearchBar onSearch={handleSearch} loading={loading} />
          <p className="search-hint">Try: XAUUSD, BTCUSD, EURUSD, AAPL, TSLA</p>
        </section>

        {/* Status */}
        {error && (
          <div className="status-error">⚠️ {error}</div>
        )}

        {/* Cards */}
        <section className="cards-section">
          {loading ? (
            <div className="loading-grid">
              {[1, 2].map((i) => <div key={i} className="card skeleton" />)}
            </div>
          ) : (
            <div className="cards-grid">
              {prices.map((p) => (
                <PriceCard key={p.symbol || p.originalSymbol} data={p} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>Live data via Yahoo Finance · Refreshes on search</p>
      </footer>
    </div>
  );
}

export default App;
