<div align="center">

<img src="https://img.shields.io/badge/StockPulse-ULTIMATE-00d4aa?style=for-the-badge&labelColor=04080f&logo=trending-up&logoColor=00d4aa" alt="StockPulse" height="40"/>

# 📈 StockPulse ULTIMATE
### *Real-Time Stock Market Dashboard*

> Track every move. Catch every opportunity. Never miss a pulse.

[![MIT License](https://img.shields.io/badge/License-MIT-00d4aa?style=flat-square)](LICENSE)
[![HTML](https://img.shields.io/badge/Frontend-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Live Data](https://img.shields.io/badge/Data-Live_Stock_APIs-00d4aa?style=flat-square&logo=databricks&logoColor=white)](#-data-sources--apis)
[![Last Commit](https://img.shields.io/github/last-commit/Stelios-developer/Stock-Pulse?style=flat-square&color=00d4aa)](https://github.com/Stelios-developer/Stock-Pulse/commits)
[![Repo Size](https://img.shields.io/github/repo-size/Stelios-developer/Stock-Pulse?style=flat-square&color=00d4aa)](https://github.com/Stelios-developer/Stock-Pulse)

<br/>

![StockPulse Dashboard Preview](docs/screenshots/dashboard.png)

</div>

---

## 📖 About

**StockPulse ULTIMATE** is a sleek, real-time stock market dashboard built entirely with vanilla HTML, CSS, and JavaScript — no heavy frameworks, no bloat. Drop it in a browser and instantly get a professional-grade trading interface with live price feeds, interactive charts, a portfolio overview, sector performance, and price alerts.

Designed with a dark glassmorphism aesthetic, animated ticker tape, and buttery-smooth transitions, StockPulse looks and feels like a tool you'd pay for — built open-source.

---

## ✨ Features

### 📡 Live Ticker Tape
A scrolling real-time price tape across the top of the screen — just like Bloomberg Terminal. Hover to pause it. Stocks flash green on gains, red on losses.

### 💼 Portfolio Summary Bar
At a glance, see your total portfolio value, number of gainers vs losers, average change, and total symbols being tracked — updated on every refresh cycle.

### 📊 Three View Modes
Switch seamlessly between:

| View | Description |
|---|---|
| ⊞ **Grid** | Card-based layout with full stock details |
| ≡ **List** | Compact table for scanning many tickers fast |
| ◈ **Heatmap** | Color-coded size map — instantly spot movers |

### 🔍 Symbol Search & Add
Search any stock symbol live and add it to your watchlist on the fly. Symbols are remembered across sessions.

### 📉 Interactive Price Chart
Click any stock card to open a detailed modal with:
- Candlestick / line chart with canvas rendering
- Time range selector: **1D · 5D · 1M · 3M · 6M · 1Y**
- Crosshair tooltip showing OHLC data on hover
- 52-week high/low range indicator
- Volume, P/E ratio, market cap, dividend yield

### 🔔 Price Alerts
Set custom price alerts for any symbol — above or below a target. The bell icon badge lights up the moment a threshold is crossed.

### 🌐 Market Overview & Sectors
Real-time overview of major indices (S&P 500, NASDAQ, DOW, VIX) plus sector performance bars — Technology, Healthcare, Energy, Financials, Consumer, and more.

### 📰 Market News Feed
Scrollable news panel with live-refreshing market headlines, timestamps, and source tags — all inside the same single-page interface.

### ⚡ Smart Refresh Engine
Auto-refreshes every 15 seconds with a live countdown timer. Price cards flash green or red on each update to signal direction. A skeleton loader keeps the UI smooth during fetches.

### 🎨 Premium Dark UI
- Glassmorphism cards with `backdrop-filter: blur`
- Noise texture + radial glow background layers
- Subtle grid overlay for depth
- DM Sans + Syne typefaces
- Custom scrollbars, animated live dot, smooth modal transitions

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Markup** | HTML5 | Structure & semantics |
| **Styling** | Tailwind CSS (CDN) | Utility-first responsive design |
| **Charts** | HTML5 Canvas API | Custom price chart rendering |
| **Logic** | Vanilla JavaScript (ES6+) | All app logic, state, and data |
| **Fonts** | Google Fonts (DM Sans + Syne) | Typography |
| **Data** | Yahoo Finance API (via proxy) | Live stock prices |
| **Deployment** | GitHub Pages / any static host | Zero-config hosting |

> **No build step. No npm. No framework.** Open `app/index.html` and it runs.

---

## 🚀 Getting Started

### Option 1 — Just Open It (Quickest)

```bash
git clone https://github.com/Stelios-developer/Stock-Pulse.git
cd Stock-Pulse
```

Then open `app/index.html` in your browser. That's it. ✅

### Option 2 — Serve Locally (Recommended for API calls)

Using Python:
```bash
python -m http.server 8080 --directory app
```

Using Node.js:
```bash
npx serve app
```

Then visit `http://localhost:8080`

### Option 3 — Deploy to GitHub Pages

1. Go to your repo → **Settings → Pages**
2. Set source to `main` branch, root folder
3. Your dashboard will be live at `https://stelios-developer.github.io/Stock-Pulse/app/`

---

## 📁 Project Structure

```
Stock-Pulse/
├── app/
│   ├── index.html            # Page markup
│   ├── app.js                # Start-up, refresh loop & keyboard
│   ├── watchlist/            # Cards, list, heatmap, sorting & search
│   ├── stock-details/        # Detail modal
│   ├── alerts/               # Price alerts & toasts
│   ├── portfolio/            # Portfolio summary bar
│   ├── market/               # Market overview, sectors & news
│   ├── ticker/               # Ticker tape
│   ├── charts/               # Canvas charts
│   └── shared/               # Config, state, API, demo data & styles
├── docs/
│   ├── CONTRIBUTING.md
│   └── screenshots/
├── LICENSE
└── README.md
```

> Plain HTML, CSS, and JavaScript, with one folder per feature. No dependencies to install, no build process required.

---

## ⚙️ Configuration

By default, StockPulse runs in **demo mode** with simulated price data so it works offline and without any API key.

To connect real live data, create `app/shared/config.local.js` with your [Finnhub](https://finnhub.io/register) key. Git ignores this file, so the key stays on your computer:

```javascript
window.FINNHUB_API_KEY = 'YOUR_API_KEY_HERE';
```

The other settings are in `app/shared/config.js`:

```javascript
const CONFIG = {
  refreshInterval: 15000,      // Auto-refresh every 15 seconds
  defaultSymbols: [            // Your default watchlist
    'AAPL','MSFT','GOOGL','AMZN',
    'NVDA','TSLA','META','NFLX'
  ],
};
```

Free data sources that work with StockPulse:
- [Alpha Vantage](https://www.alphavantage.co/) — free tier available
- [Finnhub](https://finnhub.io/) — generous free tier
- [Yahoo Finance (unofficial)](https://query1.finance.yahoo.com/) — no key needed

---

## 🎨 UI Highlights

```
Background layers:   Noise texture + radial glow + subtle grid
Card style:          Glassmorphism — blur(24px) with dark gradient fills
Color palette:       #00d4aa (teal accent) · #22c55e (gain) · #ef4444 (loss)
Animations:          Ticker scroll · price flash · skeleton shimmer · modal slide-up
Typography:          Syne (headings) + DM Sans (body)
```

---

## 🔌 Data Sources & APIs

StockPulse fetches **real-time stock prices, OHLC data, volume, and market indices** using live financial APIs. No data is hardcoded — every price you see is pulled fresh on each refresh cycle.

| API | What It Provides | Docs |
|---|---|---|
| **Yahoo Finance** | Real-time quotes, OHLC history, volume | [query1.finance.yahoo.com](https://query1.finance.yahoo.com/) |
| **Alpha Vantage** | Intraday & daily price data, fundamentals | [alphavantage.co](https://www.alphavantage.co/) |
| **Finnhub** | Live quotes, company profiles, market news | [finnhub.io](https://finnhub.io/) |

### How it works

Every **15 seconds**, the app fires API requests for each symbol in your watchlist. The response is parsed and mapped directly to the UI — price cards flash green or red to show the direction of the change, the ticker tape updates, and the portfolio summary recalculates instantly.

```javascript
// Simplified fetch flow
async function fetchPrice(symbol) {
  const res = await fetch(`${API_BASE}/quote?symbol=${symbol}&apikey=${CONFIG.apiKey}`);
  const data = await res.json();
  updateCard(symbol, data.price, data.change, data.changePercent);
}
```

> Yahoo Finance's public endpoint works **without an API key**. For higher rate limits and historical OHLC data, sign up for a free key at [Alpha Vantage](https://www.alphavantage.co/support/#api-key) or [Finnhub](https://finnhub.io/register).

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** this repository
2. **Create** a new branch: `git checkout -b feature/your-feature-name`
3. **Commit** your changes: `git commit -m "Add: your feature description"`
4. **Push** to your branch: `git push origin feature/your-feature-name`
5. **Open** a Pull Request

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for full guidelines.

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with 💚 by [Stelios](https://github.com/Stelios-developer)

*If you find this useful, drop a ⭐ — it means a lot!*

</div>
