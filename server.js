import express from 'express';
import cors from 'cors';
import { mapSymbol } from './mapper.js';
import { fetchChartQuote } from './api.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for all requests (allows frontend to access the API)
app.use(cors());
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// GET /api/prices?symbols=XAUUSD,BTCUSD
app.get('/api/prices', async (req, res) => {
  try {
    const symbolsQuery = req.query.symbols;
    if (!symbolsQuery) {
      return res.status(400).json({ error: 'Missing "symbols" query parameter.' });
    }

    const symbols = symbolsQuery
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    if (symbols.length === 0) {
      return res.status(400).json({ error: 'No valid symbols provided.' });
    }

    const symbolMaps = symbols.map(mapSymbol);
    const results = await Promise.all(symbolMaps.map(fetchChartQuote));

    res.json(results);
  } catch (error) {
    console.error('Error fetching prices:', error);
    res.status(500).json({ error: 'Internal server error while fetching prices.' });
  }
});

// GET /api/price?symbol=XAUUSD
app.get('/api/price', async (req, res) => {
  try {
    const symbolQuery = req.query.symbol;
    if (!symbolQuery) {
      return res.status(400).json({ error: 'Missing "symbol" query parameter.' });
    }

    const symbolMap = mapSymbol(symbolQuery.trim());
    const result = await fetchChartQuote(symbolMap);

    if (result.error) {
      return res.status(404).json(result);
    }

    res.json(result);
  } catch (error) {
    console.error('Error fetching single price:', error);
    res.status(500).json({ error: 'Internal server error while fetching price.' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
