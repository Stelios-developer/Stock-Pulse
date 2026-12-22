// ═══════════════════════════════════════════════════════════════
// STOCK CARD (grid view)
// ═══════════════════════════════════════════════════════════════
function stockCard(s, idx) {
    const pos = (s.dp||0) >= 0;
    const w52pct = ((s.c - s.w52l) / Math.max(s.w52h - s.w52l, .01)) * 100;
    return `
    <div class="stock-card glass glass-hover rounded-2xl p-5 cursor-pointer fi d${Math.min(idx+1,8)} relative"
         id="card-${s.symbol}" onclick="openModal('${s.symbol}')"
         role="button" tabindex="0" aria-label="${s.name}">

        <!-- Top row -->
        <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                     style="background:${gainBg(pos)};border:1px solid ${gainBorder(pos)}">
                    ${s.logo}
                </div>
                <div>
                    <div class="flex items-center gap-2">
                        <span class="font-bold text-white">${s.symbol}</span>
                        <span class="sector-tag" style="background:${gainBg(pos)};color:${pos?'var(--gain)':'var(--loss)'};border:1px solid ${gainBorder(pos)}">${s.sector}</span>
                    </div>
                    <p class="text-xs mt-0.5" style="color:var(--muted)">${s.name}</p>
                </div>
            </div>
            <div class="flex items-center gap-1 px-2.5 py-1 rounded-full" style="background:${gainBg(pos)};border:1px solid ${gainBorder(pos)}">
                <span style="${gainColor(pos)};font-size:11px">${(s.dp||0)>=0?'▲':'▼'}</span>
                <span class="text-xs font-bold" style="${gainColor(pos)}">${Math.abs(s.dp||0).toFixed(2)}%</span>
            </div>
        </div>

        <!-- Price -->
        <div class="mb-3" id="price-${s.symbol}">
            <div class="font-display font-bold text-2xl text-white">${fmt.price(s.c)}</div>
            <div class="text-sm font-medium mt-0.5" style="${gainColor(pos)}">${fmt.chg(s.d,s.dp)}</div>
        </div>

        <!-- Sparkline -->
        <canvas class="w-full block mb-3" style="height:56px" id="spark-${s.symbol}"></canvas>

        <!-- 52-week range -->
        <div class="mb-3">
            <div class="flex justify-between text-xs mb-1" style="color:var(--muted)">
                <span>52W L: ${fmt.price(s.w52l)}</span>
                <span>52W H: ${fmt.price(s.w52h)}</span>
            </div>
            <div class="week52-bar">
                <div class="week52-thumb" style="left:${Math.min(98,Math.max(2,w52pct))}%"></div>
            </div>
        </div>

        <!-- Footer -->
        <div class="flex items-center justify-between text-xs" style="color:var(--muted)">
            <span>Vol: <span class="text-white font-medium">${fmt.vol(s.v)}</span></span>
            <span>Mkt Cap: <span class="text-white font-medium">${s.mktcap||'—'}</span></span>
        </div>
    </div>`;
}

