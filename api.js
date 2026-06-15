// api.js
// Handles HTTPS fetching of real-time quotes using the v8 chart endpoint

import https from 'https';

export function fetchChartQuote(symbolMap) {
  return new Promise((resolve) => {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbolMap.target)}?interval=1d&range=1d`;
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
      }
    };
    https.get(url, options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          if (res.statusCode === 404) {
            return resolve({ symbol: symbolMap.display, error: 'Symbol Not Found' });
          }
          if (res.statusCode !== 200) {
            return resolve({ symbol: symbolMap.display, error: `HTTP Error ${res.statusCode}` });
          }
          const parsed = JSON.parse(data);
          if (parsed.chart && parsed.chart.result && parsed.chart.result[0]) {
            const meta = parsed.chart.result[0].meta;
            const price = meta.regularMarketPrice;
            const prevClose = meta.chartPreviousClose;
            const change = price !== undefined && prevClose !== undefined ? price - prevClose : undefined;
            const changePercent = change !== undefined && prevClose ? (change / prevClose) * 100 : undefined;
            
            resolve({
              symbol: symbolMap.display,
              originalSymbol: symbolMap.target,
              name: symbolMap.name || meta.shortName || meta.longName || symbolMap.display,
              price: price,
              currency: meta.currency || 'USD',
              change: change,
              changePercent: changePercent,
              high: meta.regularMarketDayHigh,
              low: meta.regularMarketDayLow,
              updatedAt: meta.regularMarketTime ? new Date(meta.regularMarketTime * 1000) : new Date()
            });
          } else {
            resolve({ symbol: symbolMap.display, error: 'Malformed Data' });
          }
        } catch (err) {
          resolve({ symbol: symbolMap.display, error: err.message });
        }
      });
    }).on('error', (err) => {
      resolve({ symbol: symbolMap.display, error: err.message });
    });
  });
}
