// ═══════════════════════════════════════════════════════════════
// DEMO DATA
// ═══════════════════════════════════════════════════════════════
const BASE = {
    AAPL:171.25, MSFT:415.80, NVDA:880.50,
    GOOGL:152.10, AMZN:183.40, TSLA:178.90,
    NFLX:618.20, META:480.65
};
const MKTCAP = {
    AAPL:'$2.65T', MSFT:'$3.09T', NVDA:'$2.17T',
    GOOGL:'$1.90T', AMZN:'$1.91T', TSLA:'$577B',
    NFLX:'$266B', META:'$1.22T'
};
const PE = {
    AAPL:28.4, MSFT:35.7, NVDA:67.2,
    GOOGL:22.1, AMZN:43.8, TSLA:52.3,
    NFLX:38.9, META:24.6
};
const W52H = { AAPL:199.62, MSFT:468.35, NVDA:974.00, GOOGL:193.31, AMZN:201.20, TSLA:299.29, NFLX:700.00, META:590.57 };
const W52L = { AAPL:124.17, MSFT:319.90, NVDA:400.00, GOOGL:115.83, AMZN:118.35, TSLA:101.81, NFLX:344.73, META:274.38 };

function genDemoQuote(symbol) {
    const base = BASE[symbol] || 100;
    const dp = (Math.random() - 0.48) * 5.5;
    const d  = base * dp / 100;
    const c  = Math.max(0.01, base + d);
    const pts = 24; let p = base * (1 + (Math.random()-.5)*.015);
    const history = [];
    for (let i=0;i<pts;i++) { p += (Math.random()-.5)*base*.009; history.push(Math.max(.01,p)); }
    history.push(c);
    return {
        c, d, dp, o: base,
        h: c*(1+Math.random()*.018), l: c*(1-Math.random()*.018),
        pc: base, v: Math.floor(Math.random()*80e6)+5e6,
        history, w52h: W52H[symbol]||c*1.3, w52l: W52L[symbol]||c*.7,
        mktcap: MKTCAP[symbol]||'N/A', pe: PE[symbol]||'N/A'
    };
}

function genRangeHistory(symbol, range) {
    const base = BASE[symbol] || 100;
    const cfgs = { '1D':{ n:78, v:.004 }, '1W':{ n:35, v:.012 }, '1M':{ n:22, v:.025 }, '3M':{ n:65, v:.04 }, '1Y':{ n:52, v:.08 }, '5Y':{ n:60, v:.15 } };
    const cfg = cfgs[range]||cfgs['1D'];
    let p = base*(1-cfg.v*1.5); const hist = [];
    for (let i=0;i<cfg.n;i++) { p+=( Math.random()>.47?1:-1)*base*cfg.v*(Math.random()*.8+.2); hist.push(Math.max(.01,p)); }
    return hist;
}

