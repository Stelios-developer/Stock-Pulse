// ═══════════════════════════════════════════════════════════════
// SORT / VIEW
// ═══════════════════════════════════════════════════════════════
function getSortedStocks() {
    const list=CONFIG.WATCHLIST.map(s=>state.stocks[s.symbol]).filter(Boolean);
    return list.sort((a,b)=>{
        if(state.sortKey==='symbol') return a.symbol.localeCompare(b.symbol);
        if(state.sortKey==='price') return b.c-a.c;
        if(state.sortKey==='change') return b.dp-a.dp;
        if(state.sortKey==='volume') return b.v-a.v;
        return 0;
    });
}
function sortStocks(key, btn) {
    state.sortKey=key;
    document.querySelectorAll('.sort-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderStocks();
}
function setView(view, btn) {
    state.currentView=view;
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const grid=document.getElementById('stocks-grid');
    const hmap=document.getElementById('heatmap-view');
    if(view==='heatmap'){ grid.classList.add('hidden'); hmap.classList.remove('hidden'); renderHeatmap(); }
    else { hmap.classList.add('hidden'); grid.classList.remove('hidden'); renderStocks(); }
}

