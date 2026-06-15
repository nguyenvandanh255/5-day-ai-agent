// renderer.js
// Handles terminal drawing and layouts

import { formatPrice, formatChange } from './formatter.js';

export function renderTable(results) {
  const bold = (str) => `\x1b[1m${str}\x1b[0m`;
  const cyan = (str) => `\x1b[36m${str}\x1b[0m`;
  const green = (str) => `\x1b[32m${str}\x1b[0m`;
  const red = (str) => `\x1b[31m${str}\x1b[0m`;
  const gray = (str) => `\x1b[90m${str}\x1b[0m`;
  const yellow = (str) => `\x1b[33m${str}\x1b[0m`;

  const header = `
\x1b[36m┌────────────────────────────────────────────────────────────────────────────────┐
│                       \x1b[1mMARKET WATCH - REAL-TIME PRICES\x1b[0m\x1b[36m                          │
└────────────────────────────────────────────────────────────────────────────────┘\x1b[0m
  ${bold('Symbol'.padEnd(12))} ${bold('Asset Name'.padEnd(22))} ${bold('Price'.padEnd(14))} ${bold('24h Change'.padEnd(20))} ${bold('24h Range')}
  ${gray('─'.repeat(80))}`;

  console.log(header);

  for (const item of results) {
    if (item.error) {
      console.log(`  ${red(item.symbol.padEnd(12))} ${yellow(item.error.padEnd(22))} ${gray('N/A'.padEnd(14))} ${gray('N/A'.padEnd(20))} N/A`);
      continue;
    }

    const symbol = item.symbol || 'N/A';
    const name = (item.name || 'N/A').slice(0, 20);
    const priceVal = item.price;
    const currency = item.currency || 'USD';
    const change = item.change;
    const changePercent = item.changePercent;
    const high = item.high;
    const low = item.low;

    const priceStr = formatPrice(priceVal, currency);
    const changeStr = formatChange(change, changePercent, currency);
    const rangeStr = (high !== undefined && low !== undefined) 
      ? `${formatPrice(low, currency)} - ${formatPrice(high, currency)}` 
      : 'N/A';

    const colorFn = change >= 0 ? green : red;

    console.log(`  ${cyan(symbol.padEnd(12))} ${name.padEnd(22)} ${bold(priceStr.padEnd(14))} ${colorFn(changeStr.padEnd(20))} ${rangeStr}`);
  }

  console.log(`  ${gray('─'.repeat(80))}`);
  console.log(`  ${gray(`Last Updated: ${new Date().toLocaleString()}`)}`);
  console.log();
}

export function showHelp() {
  console.log(`
\x1b[36mMarket Watch Price Tracker CLI\x1b[0m

\x1b[1mUsage:\x1b[0m
  node index.js [options] [symbols...]

\x1b[1mArguments:\x1b[0m
  symbols               Optional list of ticker symbols to track.
                        Automatically normalizes common names (e.g. XAUUSD, BTCUSD).
                        Defaults to: XAU/USD (Gold Futures) and BTC/USD (Bitcoin).

\x1b[1mOptions:\x1b[0m
  -w, --watch [secs]    Enable watch mode to auto-refresh quotes every N seconds (default: 10s).
  -j, --json            Output the results in raw JSON format (disables visual layout).
  -h, --help            Display this help screen.

\x1b[1mExamples:\x1b[0m
  node index.js                     # Default Gold and Bitcoin spot price
  node index.js ETHUSD AAPL EURUSD  # Custom symbols (Ethereum, Apple, Euro/USD)
  node index.js -w 5                # Watch default pairs, refreshing every 5 seconds
  node index.js --json BTCUSD       # Output Bitcoin price details as JSON
  `);
}
