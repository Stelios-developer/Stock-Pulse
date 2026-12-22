// ═══════════════════════════════════════════════════════════════
// MARKET OVERVIEW
// ═══════════════════════════════════════════════════════════════
const INDICES = [
    { name:'S&P 500',  base:5234, sym:'SPX' },
    { name:'NASDAQ',   base:16432,sym:'NDX' },
    { name:'DOW',      base:38976,sym:'DJI' },
    { name:'VIX',      base:14.8, sym:'VIX' },
];
function renderMarketOverview() {
    const el = document.getElementById('market-overview-list');
    el.innerHTML = INDICES.map(idx => {
        const dp=(Math.random()-.45)*2.2;
        const pos=dp>=0;
        const c=idx.base*(1+dp/100);
        return `<div class="flex items-center justify-between py-2" style="border-bottom:1px solid var(--border)">
            <div>
                <span class="font-semibold text-white text-sm">${idx.name}</span>
                <span class="text-xs ml-2" style="color:var(--muted)">${idx.sym}</span>
            </div>
            <div class="text-right">
                <div class="font-bold text-sm text-white">${idx.sym==='VIX'?c.toFixed(2):'$'+c.toLocaleString('en-US',{maximumFractionDigits:0})}</div>
                <div class="text-xs font-semibold" style="${gainColor(pos)}">${fmt.pct(dp)}</div>
            </div>
        </div>`;
    }).join('');
}

const SECTORS = [
    { name:'Technology',  dp: 1.8 },
    { name:'Consumer',    dp:-0.4 },
    { name:'Healthcare',  dp: 0.6 },
    { name:'Finance',     dp:-1.1 },
    { name:'Energy',      dp: 2.3 },
    { name:'Auto/EV',     dp:-2.7 },
];
function renderSectorBars() {
    const el = document.getElementById('sector-bars');
    const max=Math.max(...SECTORS.map(s=>Math.abs(s.dp)));
    el.innerHTML = SECTORS.map(s => {
        const pos=s.dp>=0;
        const w=Math.abs(s.dp)/max*100;
        return `<div>
            <div class="flex justify-between text-xs mb-1">
                <span class="text-white font-medium">${s.name}</span>
                <span style="${gainColor(pos)};font-weight:600">${fmt.pct(s.dp)}</span>
            </div>
            <div class="prog-bar">
                <div class="prog-fill" style="width:${w}%;background:${pos?'var(--gain)':'var(--loss)'}"></div>
            </div>
        </div>`;
    }).join('');
}

