// ═══════════════════════════════════════════════════════════════
// LIST VIEW
// ═══════════════════════════════════════════════════════════════
function stockListRow(s, idx) {
    const pos=(s.dp||0)>=0;
    const w52pct=((s.c-s.w52l)/Math.max(s.w52h-s.w52l,.01))*100;
    return `
    <div class="stock-list-row glass glass-hover rounded-xl px-5 py-3 cursor-pointer flex items-center gap-4 fi d1" style="animation-delay:${idx*0.04}s" onclick="openModal('${s.symbol}')">
        <div class="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0" style="background:${gainBg(pos)}">${s.logo}</div>
        <div class="w-16 flex-shrink-0">
            <div class="font-bold text-white text-sm">${s.symbol}</div>
            <div class="text-xs" style="color:var(--muted)">${s.sector}</div>
        </div>
        <div class="flex-1 hidden sm:block text-xs" style="color:var(--muted)">${s.name}</div>
        <div class="w-24 text-right flex-shrink-0">
            <div class="font-bold text-white text-sm">${fmt.price(s.c)}</div>
            <div class="text-xs" style="${gainColor(pos)}">${fmt.pct(s.dp)}</div>
        </div>
        <div class="w-32 flex-shrink-0 hidden md:block">
            <div class="week52-bar">
                <div class="week52-thumb" style="left:${Math.min(98,Math.max(2,w52pct))}%"></div>
            </div>
            <div class="flex justify-between text-xs mt-1" style="color:var(--muted)">
                <span>${fmt.price(s.w52l)}</span><span>${fmt.price(s.w52h)}</span>
            </div>
        </div>
        <div class="w-20 text-right hidden lg:block">
            <div class="text-xs text-white">${fmt.vol(s.v)}</div>
            <div class="text-xs" style="color:var(--muted)">Volume</div>
        </div>
        <canvas class="hidden xl:block" style="width:80px;height:32px" id="spark-${s.symbol}"></canvas>
    </div>`;
}

