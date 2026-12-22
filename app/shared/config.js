// ═══════════════════════════════════════════════════════════════
// CONFIG
// ═══════════════════════════════════════════════════════════════
const CONFIG = {
    API_KEY: window.FINNHUB_API_KEY || '', // set in config.local.js
    DEMO_MODE: true,
    REFRESH_INTERVAL: 15,
    WATCHLIST: [
        { symbol:'AAPL', name:'Apple Inc',         logo:'🍎', sector:'Technology',   color:'#a78bfa' },
        { symbol:'MSFT', name:'Microsoft Corp',     logo:'🪟', sector:'Technology',   color:'#60a5fa' },
        { symbol:'NVDA', name:'NVIDIA Corp',        logo:'🟢', sector:'Technology',   color:'#4ade80' },
        { symbol:'GOOGL',name:'Alphabet Inc',       logo:'G',  sector:'Technology',   color:'#facc15' },
        { symbol:'AMZN', name:'Amazon.com Inc',     logo:'📦', sector:'Consumer',     color:'#fb923c' },
        { symbol:'TSLA', name:'Tesla Inc',          logo:'⚡', sector:'Auto/EV',      color:'#f87171' },
        { symbol:'NFLX', name:'Netflix Inc',        logo:'🎬', sector:'Media',        color:'#f43f5e' },
        { symbol:'META', name:'Meta Platforms',     logo:'𝕄',  sector:'Technology',   color:'#818cf8' },
    ]
};
if (CONFIG.API_KEY && CONFIG.API_KEY.length > 5) CONFIG.DEMO_MODE = false;

