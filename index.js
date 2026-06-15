#!/usr/bin/env node

// index.js
// Main entry point for the Market Watch Price Tracker CLI

import { mapSymbol } from './mapper.js';
import { fetchChartQuote } from './api.js';
import { renderTable, showHelp } from './renderer.js';

async function main() {
  const args = process.argv.slice(2);

  let watch = false;
  let watchInterval = 10; // default 10 seconds
  let json = false;
  let help = false;
  const rawSymbols = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '-w' || arg === '--watch') {
      watch = true;
      const nextArg = args[i + 1];
      if (nextArg && !nextArg.startsWith('-') && !isNaN(nextArg)) {
        watchInterval = Math.max(1, parseFloat(nextArg)); // minimum 1 second
        i++;
      }
    } else if (arg === '-j' || arg === '--json') {
      json = true;
    } else if (arg === '-h' || arg === '--help') {
      help = true;
    } else if (arg.startsWith('-')) {
      console.error(`\x1b[31mUnknown option: ${arg}\x1b[0m`);
      console.log(`Use -h or --help for usage information.`);
      process.exit(1);
    } else {
      rawSymbols.push(arg);
    }
  }

  if (help) {
    showHelp();
    process.exit(0);
  }

  // Fallback to default symbols
  const inputSymbols = rawSymbols.length > 0 ? rawSymbols : ['XAUUSD', 'BTCUSD'];
  const symbolMaps = inputSymbols.map(mapSymbol);

  const runOnce = async () => {
    try {
      const results = await Promise.all(symbolMaps.map(fetchChartQuote));
      if (json) {
        console.log(JSON.stringify(results, null, 2));
      } else {
        if (watch) {
          console.clear();
        }
        renderTable(results);
      }
    } catch (err) {
      if (json) {
        console.log(JSON.stringify({ error: err.message }));
      } else {
        console.error(`\x1b[31mError fetching quotes: ${err.message}\x1b[0m`);
      }
      if (!watch) {
        process.exit(1);
      }
    }
  };

  // Execution
  await runOnce();

  if (watch) {
    setInterval(runOnce, watchInterval * 1000);
  }
}

main();
