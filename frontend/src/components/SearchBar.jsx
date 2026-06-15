export default function SearchBar({ onSearch, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const query = e.target.query.value.trim();
    if (query) onSearch(query.toUpperCase());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        id="search-input"
        name="query"
        type="text"
        className="search-input"
        placeholder="Enter symbol(s) e.g. XAUUSD or BTCUSD,EURUSD"
        disabled={loading}
        autoComplete="off"
      />
      <button
        id="search-button"
        type="submit"
        className="search-btn"
        disabled={loading}
      >
        {loading ? (
          <span className="spinner" />
        ) : (
          '🔍 Search'
        )}
      </button>
    </form>
  );
}
