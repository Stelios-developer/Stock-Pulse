// ═══════════════════════════════════════════════════════════════
// PORTFOLIO BAR
// ═══════════════════════════════════════════════════════════════
function updatePortfolioBar() {
    const vals = Object.values(state.stocks);
    if (!vals.length) return;
    const total = vals.reduce((a,s)=>a+(s.c||0),0);
    const totalChg = vals.reduce((a,s)=>a+(s.d||0),0);
    const avgPct = vals.reduce((a,s)=>a+(s.dp||0),0)/vals.length;
    const gainers = vals.filter(s=>(s.dp||0)>=0).length;
    const losers  = vals.length - gainers;
    const pos = totalChg >= 0;
    document.getElementById('port-total').textContent = fmt.price(total);
    const pc = document.getElementById('port-change');
    pc.textContent = fmt.chg(totalChg, avgPct);
    pc.style.cssText = gainColor(pos);
    document.getElementById('port-gainers').textContent = gainers;
    document.getElementById('port-losers').textContent  = losers;
    document.getElementById('port-avg').textContent     = fmt.pct(avgPct);
    document.getElementById('port-avg').style.cssText   = gainColor(pos);
    document.getElementById('port-count').textContent   = vals.length + ' stocks';
}

