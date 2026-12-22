// ═══════════════════════════════════════════════════════════════
// ALERTS
// ═══════════════════════════════════════════════════════════════
function openAlertsPanel() {
    // populate symbol select
    const sel=document.getElementById('alert-symbol');
    sel.innerHTML=CONFIG.WATCHLIST.map(s=>`<option value="${s.symbol}">${s.symbol} – ${s.name}</option>`).join('');
    document.getElementById('alerts-panel').classList.remove('translate-x-full');
}
function closeAlertsPanel() {
    document.getElementById('alerts-panel').classList.add('translate-x-full');
}
function addAlert() {
    const symbol=document.getElementById('alert-symbol').value;
    const type=document.getElementById('alert-type').value;
    const price=parseFloat(document.getElementById('alert-price').value);
    if(!symbol||!price||isNaN(price)) return;
    state.alerts.push({ id:Date.now(), symbol, type, price, triggered:false });
    document.getElementById('alert-price').value='';
    renderAlertsList();
}
function removeAlert(id) {
    state.alerts = state.alerts.filter(a=>a.id!==id);
    renderAlertsList();
    updateAlertBadge();
}
function renderAlertsList() {
    const el=document.getElementById('alerts-list');
    if(!state.alerts.length){ el.innerHTML=`<p class="text-sm" style="color:var(--muted)">No alerts set.</p>`; return; }
    el.innerHTML=state.alerts.map(a=>`
    <div class="alert-item ${a.triggered?'opacity-60':''}">
        <div class="flex-1">
            <span class="font-bold text-white text-sm">${a.symbol}</span>
            <span class="text-xs ml-2" style="color:var(--muted)">${a.type==='above'?'▲ above':'▼ below'} ${fmt.price(a.price)}</span>
            ${a.triggered?'<span class="ml-2 text-xs font-bold" style="color:var(--warn)">✓ TRIGGERED</span>':''}
        </div>
        <button onclick="removeAlert(${a.id})" class="text-xs px-2 py-1 rounded" style="color:var(--loss);background:rgba(239,68,68,.08)">✕</button>
    </div>`).join('');
}
function checkAlerts() {
    state.alerts.forEach(a=>{
        if(a.triggered) return;
        const s=state.stocks[a.symbol]; if(!s) return;
        const hit=(a.type==='above'&&s.c>=a.price)||(a.type==='below'&&s.c<=a.price);
        if(hit){ a.triggered=true; state.alertCount++; updateAlertBadge(); renderAlertsList(); showToast(`🔔 ${a.symbol} ${a.type==='above'?'above':'below'} ${fmt.price(a.price)}`); }
    });
}
function updateAlertBadge() {
    const b=document.getElementById('alert-badge');
    const cnt=state.alerts.filter(a=>a.triggered).length;
    if(cnt>0){ b.textContent=cnt; b.classList.remove('hidden'); }
    else b.classList.add('hidden');
}
function showToast(msg) {
    const t=document.createElement('div');
    t.className='fixed bottom-6 right-6 z-50 glass rounded-xl px-5 py-3 text-sm font-medium text-white';
    t.style.cssText='border-color:rgba(0,212,170,.3);animation:mup .3s ease;box-shadow:0 8px 32px rgba(0,0,0,.5)';
    t.textContent=msg;
    document.body.appendChild(t);
    setTimeout(()=>t.remove(),4000);
}

