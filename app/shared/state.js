// ═══════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════
const state = {
    stocks: {},
    priceHistory: {},
    lastPrices: {},
    loading: true,
    lastUpdate: null,
    refreshCountdown: CONFIG.REFRESH_INTERVAL,
    selectedStock: null,
    selectedRange: '1D',
    currentView: 'grid',
    sortKey: 'symbol',
    alerts: [],
    triggeredAlerts: new Set(),
    alertCount: 0
};

