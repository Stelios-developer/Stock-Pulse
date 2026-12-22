// ═══════════════════════════════════════════════════════════════
// HEATMAP VIEW
// ═══════════════════════════════════════════════════════════════
function renderHeatmap() {
    const grid = document.getElementById('heatmap-grid');
    const sorted = getSortedStocks();
    grid.innerHTML = sorted.map(s => {
        const pos=(s.dp||0)>=0;
        const intensity=Math.min(1,Math.abs(s.dp||0)/5);
        const r=pos?`rgba(34,197,94,${.08+intensity*.35})`:`rgba(239,68,68,${.08+intensity*.35})`;
        return `<div class="rounded-xl p-4 cursor-pointer transition-all hover:scale-105 hover:shadow-lg fi d1 text-center" style="background:${r};border:1px solid ${gainBorder(pos)}" onclick="openModal('${s.symbol}')">
            <div class="text-2xl mb-1">${s.logo}</div>
            <div class="font-bold text-white text-sm">${s.symbol}</div>
            <div class="text-xs font-bold mt-0.5" style="${gainColor(pos)}">${fmt.pct(s.dp)}</div>
            <div class="text-xs mt-0.5" style="color:var(--muted)">${fmt.price(s.c)}</div>
        </div>`;
    }).join('');
}

