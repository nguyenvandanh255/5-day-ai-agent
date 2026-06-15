# 📈 PriceTracker — Fullstack Live Price App

A fullstack web application that fetches and displays **real-time prices** for commodities and cryptocurrencies (Gold, Bitcoin, Forex, Stocks) using the **Yahoo Finance API**.

Built with **Node.js + Express** (backend) and **React + Vite** (frontend).

---

## 🗂️ Project Structure

```
Day 1/
├── api.js              # Yahoo Finance HTTPS fetch logic
├── formatter.js        # CLI number/color formatter (legacy)
├── index.js            # Original CLI entry point
├── mapper.js           # Symbol mapping (e.g. XAUUSD → GC=F)
├── renderer.js         # CLI table renderer (legacy)
├── server.js           # Express REST API server (port 3001)
├── package.json        # Root package (backend deps + scripts)
│
└── frontend/           # React + Vite frontend app
    ├── index.html
    ├── vite.config.js  # Vite config with /api proxy
    ├── package.json    # Frontend deps
    └── src/
        ├── main.jsx
        ├── App.jsx               # Main app component
        ├── index.css             # Global dark-mode styles
        └── components/
            ├── SearchBar.jsx     # Symbol search form
            └── PriceCard.jsx     # Price display card
```

---

## ✅ Prerequisites

- **Node.js** v18+ — [Download](https://nodejs.org)
- **npm** v9+
- Internet connection (for Yahoo Finance API)

---

## 🚀 Installation

### Step 1 — Install backend dependencies

```powershell
& "C:\Program Files\nodejs\npm.cmd" install --prefix "e:/[WORK] All stuff related to work/AI/5 Day AI Insensive Course/Day 1"
```

### Step 2 — Install frontend dependencies

```powershell
& "C:\Program Files\nodejs\npm.cmd" install --prefix "e:/[WORK] All stuff related to work/AI/5 Day AI Insensive Course/Day 1/frontend"
```

---

## ▶️ Running the App

You need **two terminal windows** — one for each server.

### Terminal 1 — Start the Backend (Express API)

```powershell
& "C:\Program Files\nodejs\node.exe" "e:\[WORK] All stuff related to work\AI\5 Day AI Insensive Course\Day 1\server.js"
```

> Backend starts at: **http://localhost:3001**

---

### Terminal 2 — Start the Frontend (Vite + React)

```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev --prefix "e:/[WORK] All stuff related to work/AI/5 Day AI Insensive Course/Day 1/frontend"
```

> Frontend starts at: **http://localhost:5173**

---

### 🌐 Open in Browser

```
http://localhost:5173
```

---

## 🔌 Backend API Reference

Base URL: `http://localhost:3001`

### `GET /api/prices?symbols=XAUUSD,BTCUSD`

Fetch **multiple** symbols in one request.

**Query Params:**
| Param | Type | Example | Description |
|-------|------|---------|-------------|
| `symbols` | string | `XAUUSD,BTCUSD` | Comma-separated list of symbols |

**Example Request:**
```
GET http://localhost:3001/api/prices?symbols=XAUUSD,BTCUSD
```

**Example Response:**
```json
[
  {
    "symbol": "XAU/USD",
    "originalSymbol": "GC=F",
    "name": "Gold Spot (Futures)",
    "price": 4359,
    "currency": "USD",
    "change": 120.2,
    "changePercent": 2.84,
    "high": 4366.1,
    "low": 4283.4,
    "updatedAt": "2026-06-15T09:41:29.000Z"
  },
  {
    "symbol": "BTC/USD",
    "originalSymbol": "BTC-USD",
    "name": "Bitcoin USD",
    "price": 65535.51,
    "currency": "USD",
    "change": -174.58,
    "changePercent": -0.27,
    "high": 65849.53,
    "low": 65333.9,
    "updatedAt": "2026-06-15T09:51:37.000Z"
  }
]
```

---

### `GET /api/price?symbol=EURUSD`

Fetch a **single** symbol.

**Query Params:**
| Param | Type | Example | Description |
|-------|------|---------|-------------|
| `symbol` | string | `EURUSD` | Single symbol to look up |

**Example Request:**
```
GET http://localhost:3001/api/price?symbol=EURUSD
```

**Example Response:**
```json
{
  "symbol": "EUR/USD",
  "originalSymbol": "EURUSD=X",
  "name": "Euro / US Dollar",
  "price": 1.161,
  "currency": "USD",
  "change": 0.0037,
  "changePercent": 0.32,
  "high": 1.1624,
  "low": 1.1577,
  "updatedAt": "2026-06-15T09:52:47.000Z"
}
```

---

### `GET /health`

Health check endpoint.

```json
{ "status": "ok", "time": "2026-06-15T09:51:00.000Z" }
```

---

## 🏷️ Supported Symbols

The `mapper.js` file maps friendly symbols to Yahoo Finance tickers:

| Symbol | Yahoo Ticker | Description |
|--------|-------------|-------------|
| `XAUUSD` | `GC=F` | Gold (Futures) |
| `BTCUSD` | `BTC-USD` | Bitcoin / USD |
| `ETHUSD` | `ETH-USD` | Ethereum / USD |
| `EURUSD` | `EURUSD=X` | Euro / US Dollar |
| `GBPUSD` | `GBPUSD=X` | British Pound / USD |
| `USDJPY` | `JPY=X` | USD / Japanese Yen |
| `AAPL` | `AAPL` | Apple Inc. |
| `TSLA` | `TSLA` | Tesla Inc. |

> **Unknown symbols** are passed directly to Yahoo Finance — most valid tickers work.

---

## 🎨 Frontend Features

| Feature | Detail |
|---------|--------|
| **Dark Mode** | Deep navy background with glass-morphism cards |
| **Default Pairs** | XAU/USD and BTC/USD loaded automatically on startup |
| **Search Bar** | Type any symbol and press Search or Enter |
| **Price Cards** | Live price, change (▲▼), % change, 24h High/Low |
| **Skeleton Loader** | Shimmer animation while data loads |
| **Error States** | Friendly error message if symbol not found |
| **Responsive** | Works on mobile and desktop |
| **Google Fonts** | Inter typeface for premium typography |

---

## ⚙️ Architecture

```
Browser (React @ :5173)
       │
       │  /api/prices?symbols=...   ← Vite proxy
       ▼
Express Server (:3001)
       │
       │  HTTPS fetch
       ▼
Yahoo Finance API
(query1.finance.yahoo.com)
```

- The **Vite dev server** proxies all `/api/*` requests to `http://localhost:3001`
- The **Express server** maps symbols and fetches from Yahoo Finance using raw HTTPS
- No third-party finance SDK required — pure native `https` module

---

## 🗒️ npm Scripts Reference

### Root (`Day 1/`)

| Script | Command | Description |
|--------|---------|-------------|
| `start` | `node index.js` | Run original CLI app |
| `backend` | `node server.js` | Start Express API only |

### Frontend (`Day 1/frontend/`)

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `vite` | Start Vite dev server |
| `build` | `vite build` | Build production bundle |
| `preview` | `vite preview` | Preview production build |

---

## 🐛 Troubleshooting

### `'vite' is not recognized`
Run `npm install` in the `frontend/` folder first using the `--prefix` flag as shown in the Installation section.

### `Cannot find package 'express'`
Run `npm install` in the root `Day 1/` folder using the `--prefix` flag.

### `npm` not recognized in PowerShell
Use the full path: `& "C:\Program Files\nodejs\npm.cmd"`

### API returns empty or error
- Check that the backend is running on port 3001
- Verify the symbol is valid (try a known one like `BTCUSD`)
- Yahoo Finance may occasionally rate-limit — wait a moment and retry

---

## 📦 Dependencies

### Backend
| Package | Version | Purpose |
|---------|---------|---------|
| `express` | ^4.18.2 | HTTP server framework |
| `cors` | ^2.8.5 | Cross-origin resource sharing |

### Frontend
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.x | UI framework |
| `react-dom` | ^19.x | DOM renderer |
| `vite` | ^8.x | Build tool & dev server |
| `@vitejs/plugin-react` | latest | React Fast Refresh |

---

## 📝 License

Built as part of the **5-Day AI Intensive Course — Day 1** project.
