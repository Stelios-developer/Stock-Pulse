// ═══════════════════════════════════════════════════════════════
// SEARCH
// ═══════════════════════════════════════════════════════════════
const KNOWN = {
    AAPL:'Apple Inc', MSFT:'Microsoft Corp', NVDA:'NVIDIA Corp', GOOGL:'Alphabet Inc',
    AMZN:'Amazon.com', TSLA:'Tesla Inc', NFLX:'Netflix', META:'Meta Platforms',
    JPM:'JPMorgan Chase', BAC:'Bank of America', WMT:'Walmart', DIS:'Disney',
    INTC:'Intel Corp', AMD:'Advanced Micro Devices', PYPL:'PayPal', UBER:'Uber',
    SPOT:'Spotify', COIN:'Coinbase', PLTR:'Palantir', SNOW:'Snowflake'
};
document.getElementById('search-input').addEventListener('input', function() {
    const q=this.value.toUpperCase().trim();
    const res=document.getElementById('search-results');
    if(!q){ res.classList.add('hidden'); return; }
    const matches=Object.entries(KNOWN).filter(([sym,name])=>sym.includes(q)||name.toUpperCase().includes(q)).slice(0,6);
    if(!matches.length){ res.classList.add('hidden'); return; }
    res.classList.remove('hidden');
    res.innerHTML=matches.map(([sym,name])=>`
        <div class="px-4 py-3 cursor-pointer hover:bg-white/5 flex items-center gap-3 transition-colors" onclick="addToWatchlist('${sym}','${name}',this.parentElement)">
            <span class="font-bold text-white text-sm w-14">${sym}</span>
            <span class="text-sm" style="color:var(--muted)">${name}</span>
            <span class="ml-auto text-xs" style="color:var(--accent)">${CONFIG.WATCHLIST.find(s=>s.symbol===sym)?'✓ Watching':'+ Add'}</span>
        </div>`).join('');
});
document.getElementById('search-input').addEventListener('blur',()=>setTimeout(()=>document.getElementById('search-results').classList.add('hidden'),200));

async function addToWatchlist(sym, name, container) {
    if(CONFIG.WATCHLIST.find(s=>s.symbol===sym)){ showToast(`${sym} is already in your watchlist`); return; }
    container.classList.add('hidden');
    document.getElementById('search-input').value='';
    const logos={JPM:'🏦',BAC:'🏛',WMT:'🛒',DIS:'🏰',INTC:'💻',AMD:'🔴',PYPL:'💰',UBER:'🚗',SPOT:'🎵',COIN:'🪙',PLTR:'👁',SNOW:'❄️'};
    const sectors={JPM:'Finance',BAC:'Finance',WMT:'Retail',DIS:'Media',INTC:'Technology',AMD:'Technology',PYPL:'Fintech',UBER:'Mobility',SPOT:'Media',COIN:'Crypto',PLTR:'Technology',SNOW:'Technology'};
    const colors={'#f59e0b':'#60a5fa'};
    CONFIG.WATCHLIST.push({ symbol:sym, name, logo:logos[sym]||sym[0], sector:sectors[sym]||'Other', color:'#94a3b8' });
    BASE[sym]=150+Math.random()*300; W52H[sym]=BASE[sym]*1.35; W52L[sym]=BASE[sym]*.65; MKTCAP[sym]='N/A'; PE[sym]=(15+Math.random()*40).toFixed(1);
    const d=await API.fetchQuote(sym);
    state.stocks[sym]={...d,...CONFIG.WATCHLIST[CONFIG.WATCHLIST.length-1]};
    showToast(`✓ Added ${sym} to watchlist`);
    renderStocks(); updatePortfolioBar(); renderTicker();
    populateAlertSymbols();
}

function populateAlertSymbols() {
    const sel=document.getElementById('alert-symbol');
    if(sel) sel.innerHTML=CONFIG.WATCHLIST.map(s=>`<option value="${s.symbol}">${s.symbol} – ${s.name}</option>`).join('');
}

