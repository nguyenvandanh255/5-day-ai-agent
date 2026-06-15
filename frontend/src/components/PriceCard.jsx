export default function PriceCard({ data }) {
  if (!data) return null;

  const { symbol, name, price, currency, change, changePercent, high, low, updatedAt, error } = data;

  const isPositive = change >= 0;
  const changeColor = error ? '#888' : isPositive ? '#22c55e' : '#ef4444';
  const changeArrow = isPositive ? '▲' : '▼';

  const fmt = (n, decimals = 2) =>
    n !== undefined && n !== null
      ? Number(n).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : '—';

  const fmtTime = (t) => {
    if (!t) return '—';
    try {
      return new Date(t).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '—';
    }
  };

  return (
    <div className={`price-card ${error ? 'price-card--error' : ''}`}>
      <div className="card-header">
        <div>
          <div className="card-symbol">{symbol}</div>
          <div className="card-name">{name || symbol}</div>
        </div>
        {!error && (
          <div className="card-badge">{currency || 'USD'}</div>
        )}
      </div>

      {error ? (
        <div className="card-error-msg">⚠️ {error}</div>
      ) : (
        <>
          <div className="card-price">{fmt(price, price > 100 ? 2 : 4)}</div>

          <div className="card-change" style={{ color: changeColor }}>
            <span className="change-arrow">{changeArrow}</span>
            <span>{fmt(Math.abs(change), 4)}</span>
            <span className="change-pct">({fmt(Math.abs(changePercent), 2)}%)</span>
          </div>

          <div className="card-range">
            <div className="range-item">
              <span className="range-label">Low</span>
              <span className="range-value">{fmt(low, 2)}</span>
            </div>
            <div className="range-divider" />
            <div className="range-item">
              <span className="range-label">High</span>
              <span className="range-value">{fmt(high, 2)}</span>
            </div>
          </div>

          <div className="card-footer">
            Updated {fmtTime(updatedAt)}
          </div>
        </>
      )}
    </div>
  );
}
