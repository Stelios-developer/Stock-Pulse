// ═══════════════════════════════════════════════════════════════
// API
// ═══════════════════════════════════════════════════════════════
const API = {
    async fetchQuote(symbol) {
        if (CONFIG.DEMO_MODE) return new Promise(r => setTimeout(()=>r(genDemoQuote(symbol)), 200+Math.random()*250));
        try {
            const res = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${CONFIG.API_KEY}`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const d = await res.json();
            if (!d||d.c===0) throw new Error('No data');
            return { ...d, history: genDemoQuote(symbol).history, w52h: W52H[symbol], w52l: W52L[symbol], mktcap: MKTCAP[symbol], pe: PE[symbol] };
        } catch(e) { return { ...genDemoQuote(symbol) }; }
    },
    async fetchAll() {
        const out = {};
        for (const s of CONFIG.WATCHLIST) {
            const d = await this.fetchQuote(s.symbol);
            out[s.symbol] = { ...d, ...s };
        }
        return out;
    }
};

