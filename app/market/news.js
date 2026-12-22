// ═══════════════════════════════════════════════════════════════
// NEWS FEED
// ═══════════════════════════════════════════════════════════════
const NEWS = [
    { headline:'Fed holds rates steady, signals patience on cuts', source:'Reuters', time:'2m ago', symbol:'SPX', pos:true },
    { headline:'NVDA smashes earnings forecasts on AI chip demand surge', source:'Bloomberg', time:'14m ago', symbol:'NVDA', pos:true },
    { headline:'TSLA cuts prices in key markets amid slowing demand', source:'WSJ', time:'28m ago', symbol:'TSLA', pos:false },
    { headline:'Apple Vision Pro sales underwhelm in Q1 report', source:'FT', time:'45m ago', symbol:'AAPL', pos:false },
    { headline:'Amazon Web Services posts record cloud revenue growth', source:'CNBC', time:'1h ago', symbol:'AMZN', pos:true },
    { headline:'Meta unveils next-gen AI model, stock jumps 4%', source:'TechCrunch', time:'2h ago', symbol:'META', pos:true },
    { headline:'Netflix subscriber growth beats Wall Street targets', source:'Variety', time:'3h ago', symbol:'NFLX', pos:true },
    { headline:'Microsoft acquires AI startup in $2.1B deal', source:'Bloomberg', time:'4h ago', symbol:'MSFT', pos:true },
    { headline:'Google faces antitrust ruling on search monopoly', source:'Reuters', time:'5h ago', symbol:'GOOGL', pos:false },
];
function renderNews() {
    const el = document.getElementById('news-feed');
    el.innerHTML = NEWS.map(n => `
    <div class="news-item" onclick="openModal('${n.symbol}')">
        <div class="flex items-start gap-2 mb-1">
            <span class="sector-tag flex-shrink-0 mt-0.5" style="background:${n.pos?'rgba(34,197,94,.08)':'rgba(239,68,68,.08)'};color:${n.pos?'var(--gain)':'var(--loss)'};border:1px solid ${n.pos?'rgba(34,197,94,.2)':'rgba(239,68,68,.2)'}">${n.symbol}</span>
            <p class="text-sm text-white leading-snug">${n.headline}</p>
        </div>
        <div class="flex gap-2 text-xs mt-1" style="color:var(--muted)">
            <span>${n.source}</span><span>•</span><span>${n.time}</span>
        </div>
    </div>`).join('');
}

