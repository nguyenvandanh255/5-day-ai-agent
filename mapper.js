// mapper.js
// Maps user input symbols to their corresponding Yahoo Finance tickers

export function mapSymbol(symbol) {
  const s = symbol.trim().toUpperCase();
  switch (s) {
    case 'XAUUSD':
    case 'XAUUSD=X':
    case 'XAU-USD':
    case 'XAU':
    case 'GOLD':
      return { target: 'GC=F', display: 'XAU/USD', name: 'Gold Spot (Futures)' };
    
    case 'BTCUSD':
    case 'BTC-USD':
    case 'BTC':
      return { target: 'BTC-USD', display: 'BTC/USD', name: 'Bitcoin USD' };
    
    case 'ETHUSD':
    case 'ETH-USD':
    case 'ETH':
      return { target: 'ETH-USD', display: 'ETH/USD', name: 'Ethereum USD' };
    
    case 'XAGUSD':
    case 'XAGUSD=X':
    case 'XAG-USD':
    case 'XAG':
    case 'SILVER':
      return { target: 'SI=F', display: 'XAG/USD', name: 'Silver Spot (Futures)' };
    
    case 'EURUSD':
      return { target: 'EURUSD=X', display: 'EUR/USD', name: 'Euro / US Dollar' };
    
    case 'GBPUSD':
      return { target: 'GBPUSD=X', display: 'GBP/USD', name: 'British Pound / US Dollar' };

    case 'AUDUSD':
      return { target: 'AUDUSD=X', display: 'AUD/USD', name: 'Australian Dollar / US Dollar' };
    
    case 'USDJPY':
    case 'JPY':
      return { target: 'JPY=X', display: 'USD/JPY', name: 'US Dollar / Japanese Yen' };
    
    default:
      // Simple crypto check: translate SOLUSD -> SOL-USD
      if (s.endsWith('USD') && s.length > 5 && !s.includes('-') && !s.includes('=')) {
        const base = s.slice(0, -3);
        return { target: `${base}-USD`, display: `${base}/USD`, name: null };
      }
      return { target: symbol, display: symbol, name: null };
  }
}
