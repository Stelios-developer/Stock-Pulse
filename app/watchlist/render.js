// ═══════════════════════════════════════════════════════════════
// RENDER
// ═══════════════════════════════════════════════════════════════
function renderStocks() {
    const grid=document.getElementById('stocks-grid');
    const sorted=getSortedStocks();
    if(state.currentView==='list'){
        grid.className='flex flex-col gap-2 mb-8';
        grid.innerHTML=sorted.map((s,i)=>stockListRow(s,i)).join('');
    } else {
        grid.className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8';
        grid.innerHTML=sorted.map((s,i)=>stockCard(s,i)).join('');
    }
    requestAnimationFrame(()=>{
        sorted.forEach(s=>{
            const cv=document.getElementById(`spark-${s.symbol}`);
            if(cv) Chart.sparkline(cv,s.history||[],(s.dp||0)>=0);
        });
    });
}

