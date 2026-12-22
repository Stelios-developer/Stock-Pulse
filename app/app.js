// ═══════════════════════════════════════════════════════════════
// APP BOOTSTRAP
// ═══════════════════════════════════════════════════════════════
const App = {
    async init() {
        // skeleton
        document.getElementById('stocks-grid').innerHTML = CONFIG.WATCHLIST.map((_,i)=>`
            <div class="glass rounded-2xl p-5 fi d${Math.min(i+1,8)}">
                <div class="flex gap-3 mb-4"><div class="w-11 h-11 skel"></div><div class="flex-1"><div class="w-16 h-4 skel mb-2"></div><div class="w-24 h-3 skel"></div></div></div>
                <div class="w-28 h-7 skel mb-2"></div><div class="w-32 h-4 skel mb-4"></div>
                <div class="w-full h-14 skel mb-4"></div>
                <div class="flex justify-between"><div class="w-16 h-3 skel"></div><div class="w-20 h-3 skel"></div></div>
            </div>`).join('');
        renderMarketOverview(); renderSectorBars(); renderNews();
        await this.refresh();
        this.startTimers();
    },
    async refresh() {
        const data = await API.fetchAll();
        // detect price changes
        Object.keys(data).forEach(sym=>{
            if(state.stocks[sym]){
                const prev=state.stocks[sym].c, curr=data[sym].c;
                const el=document.getElementById(`price-${sym}`);
                if(el){ el.classList.remove('flash-up','flash-dn'); void el.offsetWidth;
                    el.classList.add(curr>prev?'flash-up':'flash-dn'); }
            }
        });
        state.stocks=data; state.lastUpdate=new Date(); state.loading=false;
        renderStocks(); updatePortfolioBar(); renderTicker(); checkAlerts();
        document.getElementById('last-update')&&(document.getElementById('last-update').textContent=fmt.time(state.lastUpdate));
    },
    startTimers() {
        setInterval(()=>this.refresh(),CONFIG.REFRESH_INTERVAL*1000);
        setInterval(()=>{
            state.refreshCountdown=Math.max(0,state.refreshCountdown-1);
            const el=document.getElementById('refresh-timer');
            if(el) el.textContent=`${state.refreshCountdown}s`;
            if(state.refreshCountdown===0) state.refreshCountdown=CONFIG.REFRESH_INTERVAL;
        },1000);
    }
};

// Keyboard
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeModal(); closeAlertsPanel(); } });
document.addEventListener('DOMContentLoaded',()=>App.init());
