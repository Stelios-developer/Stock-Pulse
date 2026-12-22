// ═══════════════════════════════════════════════════════════════
// MODAL
// ═══════════════════════════════════════════════════════════════
function openModal(symbol) {
    const s = state.stocks[symbol]; if (!s) return;
    state.selectedStock = symbol; state.selectedRange = '1D';
    const pos=(s.dp||0)>=0;
    const ranges=['1D','1W','1M','3M','1Y','5Y'];
    const w52pct=((s.c-s.w52l)/Math.max(s.w52h-s.w52l,.01))*100;
    document.getElementById('modal-body').innerHTML = `
    <div class="p-6 sm:p-8">
        <!-- Header -->
        <div class="flex items-start justify-between mb-6">
            <div class="flex items-center gap-4">
                <div class="w-14 h-14 rounded-2xl text-3xl flex items-center justify-center" style="background:${gainBg(pos)};border:1px solid ${gainBorder(pos)}">${s.logo}</div>
                <div>
                    <div class="flex items-center gap-2">
                        <h2 class="font-display font-bold text-2xl text-white">${s.symbol}</h2>
                        <span class="sector-tag" style="background:${gainBg(pos)};color:${pos?'var(--gain)':'var(--loss)'};border:1px solid ${gainBorder(pos)}">${s.sector}</span>
                    </div>
                    <p style="color:var(--muted)">${s.name}</p>
                </div>
            </div>
            <button onclick="closeModal()" class="btn-ghost px-3 py-2">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
        </div>
        <!-- Price -->
        <div class="flex items-baseline gap-3 mb-6">
            <span class="font-display font-bold text-4xl text-white">${fmt.price(s.c)}</span>
            <span class="text-lg font-semibold" style="${gainColor(pos)}">${fmt.chg(s.d,s.dp)}</span>
        </div>
        <!-- Range selector -->
        <div class="flex items-center gap-1 mb-3 flex-wrap">
            ${ranges.map(r=>`<button class="rbtn ${r===state.selectedRange?'active':''}" onclick="changeRange('${r}')">${r}</button>`).join('')}
        </div>
        <!-- Chart -->
        <div class="rounded-2xl p-4 mb-6 relative" style="background:rgba(9,15,26,.6);border:1px solid var(--border)">
            <canvas id="detail-chart" class="w-full block" style="height:200px"></canvas>
        </div>
        <!-- Stats grid -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            ${[
                ['Open', fmt.price(s.o), 'white'],
                ['Prev Close', fmt.price(s.pc), 'white'],
                ['Day High', fmt.price(s.h), 'var(--gain)'],
                ['Day Low', fmt.price(s.l), 'var(--loss)'],
            ].map(([label,val,col])=>`<div class="rounded-xl p-3" style="background:rgba(9,15,26,.6);border:1px solid var(--border)">
                <p class="text-xs mb-1" style="color:var(--muted)">${label}</p>
                <p class="font-semibold" style="color:${col}">${val}</p>
            </div>`).join('')}
        </div>
        <!-- More stats -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            ${[
                ['Volume', fmt.vol(s.v), 'white'],
                ['Mkt Cap', s.mktcap||'—', 'white'],
                ['P/E Ratio', s.pe||'—', 'white'],
                ['EPS (ttm)', s.pe&&s.c ? `$${(s.c/s.pe).toFixed(2)}` : '—', 'white'],
            ].map(([label,val,col])=>`<div class="rounded-xl p-3" style="background:rgba(9,15,26,.6);border:1px solid var(--border)">
                <p class="text-xs mb-1" style="color:var(--muted)">${label}</p>
                <p class="font-semibold" style="color:${col}">${val}</p>
            </div>`).join('')}
        </div>
        <!-- 52W range -->
        <div class="rounded-xl p-4" style="background:rgba(9,15,26,.6);border:1px solid var(--border)">
            <div class="flex justify-between text-xs mb-2">
                <span style="color:var(--muted)">52-Week Low: <span class="font-semibold" style="color:var(--loss)">${fmt.price(s.w52l)}</span></span>
                <span style="color:var(--muted)">Current: <span class="font-semibold text-white">${fmt.price(s.c)}</span></span>
                <span style="color:var(--muted)">52-Week High: <span class="font-semibold" style="color:var(--gain)">${fmt.price(s.w52h)}</span></span>
            </div>
            <div class="week52-bar">
                <div class="week52-thumb" style="left:${Math.min(98,Math.max(2,w52pct))}%"></div>
            </div>
        </div>
    </div>`;
    document.getElementById('modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(()=>{
        const cv=document.getElementById('detail-chart');
        if(cv){ const h=genRangeHistory(symbol,state.selectedRange); Chart.detailed(cv,h,pos,symbol); }
    });
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
    document.body.style.overflow='';
    document.getElementById('chart-tooltip').style.display='none';
    state.selectedStock=null;
}

function changeRange(range) {
    state.selectedRange=range;
    document.querySelectorAll('.rbtn').forEach(b=>{ b.classList.remove('active'); if(b.textContent.trim()===range)b.classList.add('active'); });
    const s=state.stocks[state.selectedStock]; if(!s) return;
    const cv=document.getElementById('detail-chart'); if(!cv) return;
    const h=genRangeHistory(state.selectedStock,range);
    Chart.detailed(cv,h,(s.dp||0)>=0,state.selectedStock);
}

