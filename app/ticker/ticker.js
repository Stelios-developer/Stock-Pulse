// ═══════════════════════════════════════════════════════════════
// TICKER TAPE
// ═══════════════════════════════════════════════════════════════
function renderTicker() {
    const items = CONFIG.WATCHLIST.map(s => {
        const d = state.stocks[s.symbol];
        if (!d) return '';
        const pos=(d.dp||0)>=0;
        const arrow=pos?'▲':'▼';
        return `<span class="inline-flex items-center gap-2 px-6" style="color:var(--muted)">
            <span class="font-bold text-white text-sm">${s.symbol}</span>
            <span class="text-sm font-semibold" style="${gainColor(pos)}">${fmt.price(d.c)}</span>
            <span class="text-xs" style="${gainColor(pos)}">${arrow} ${fmt.pct(d.dp)}</span>
        </span>`;
    }).join('<span style="color:rgba(100,116,139,.3)">│</span>');
    const inner = document.getElementById('ticker-inner');
    inner.innerHTML = items + items; // duplicate for seamless loop
}

