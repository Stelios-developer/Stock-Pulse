// ═══════════════════════════════════════════════════════════════
// CHART
// ═══════════════════════════════════════════════════════════════
const Chart = {
    sparkline(canvas, data, pos) {
        if (!canvas||!data?.length) return;
        const ctx = canvas.getContext('2d'), dpr = window.devicePixelRatio||1;
        const r = canvas.getBoundingClientRect();
        canvas.width = r.width*dpr; canvas.height = r.height*dpr;
        ctx.scale(dpr,dpr);
        const W=r.width,H=r.height,pad=3;
        const mn=Math.min(...data),mx=Math.max(...data),rng=Math.max(mx-mn,.001);
        const pts = data.map((v,i)=>({ x:pad+(i/(data.length-1||1))*(W-pad*2), y:H-pad-((v-mn)/rng)*(H-pad*2) }));
        const g=ctx.createLinearGradient(0,0,0,H);
        const col=pos?'34,197,94':'239,68,68';
        g.addColorStop(0,`rgba(${col},.28)`); g.addColorStop(1,`rgba(${col},0)`);
        ctx.beginPath(); ctx.moveTo(pts[0].x,H); pts.forEach(p=>ctx.lineTo(p.x,p.y)); ctx.lineTo(pts[pts.length-1].x,H); ctx.closePath(); ctx.fillStyle=g; ctx.fill();
        ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y); pts.forEach(p=>ctx.lineTo(p.x,p.y));
        ctx.strokeStyle=pos?'#22c55e':'#ef4444'; ctx.lineWidth=2; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.stroke();
        const lp=pts[pts.length-1];
        ctx.beginPath(); ctx.arc(lp.x,lp.y,3,0,Math.PI*2); ctx.fillStyle=pos?'#22c55e':'#ef4444'; ctx.fill();
    },

    detailed(canvas, data, pos, symbol) {
        if (!canvas||!data?.length) return;
        const ctx=canvas.getContext('2d'), dpr=window.devicePixelRatio||1;
        const r=canvas.getBoundingClientRect();
        canvas.width=r.width*dpr; canvas.height=r.height*dpr;
        ctx.scale(dpr,dpr);
        const W=r.width,H=r.height,pad={t:20,r:64,b:32,l:12};
        const cW=W-pad.l-pad.r, cH=H-pad.t-pad.b;
        const mn=Math.min(...data),mx=Math.max(...data),rng=Math.max(mx-mn,.001);
        ctx.clearRect(0,0,W,H);
        // grid
        for(let i=0;i<=4;i++){
            const y=pad.t+(i/4)*cH;
            ctx.strokeStyle='rgba(100,116,139,.08)'; ctx.lineWidth=1;
            ctx.beginPath(); ctx.moveTo(pad.l,y); ctx.lineTo(W-pad.r,y); ctx.stroke();
            const price=mx-(i/4)*rng;
            ctx.fillStyle='#475569'; ctx.font=`11px DM Sans`; ctx.textAlign='left';
            ctx.fillText(`$${price.toFixed(2)}`,W-pad.r+8,y+4);
        }
        const pts=data.map((v,i)=>({ x:pad.l+(i/(data.length-1||1))*cW, y:pad.t+cH-((v-mn)/rng)*cH }));
        const g=ctx.createLinearGradient(0,pad.t,0,H-pad.b);
        const col=pos?'34,197,94':'239,68,68';
        g.addColorStop(0,`rgba(${col},.22)`); g.addColorStop(1,`rgba(${col},0)`);
        ctx.beginPath(); ctx.moveTo(pts[0].x,H-pad.b); pts.forEach(p=>ctx.lineTo(p.x,p.y)); ctx.lineTo(pts[pts.length-1].x,H-pad.b); ctx.closePath(); ctx.fillStyle=g; ctx.fill();
        // smooth line
        ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
        for(let i=1;i<pts.length;i++){
            const xc=(pts[i].x+pts[i-1].x)/2, yc=(pts[i].y+pts[i-1].y)/2;
            ctx.quadraticCurveTo(pts[i-1].x,pts[i-1].y,xc,yc);
        }
        ctx.lineTo(pts[pts.length-1].x,pts[pts.length-1].y);
        ctx.strokeStyle=pos?'#22c55e':'#ef4444'; ctx.lineWidth=2.5; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.stroke();
        // end dot + ring
        const lp=pts[pts.length-1];
        ctx.beginPath(); ctx.arc(lp.x,lp.y,5,0,Math.PI*2); ctx.fillStyle=pos?'#22c55e':'#ef4444'; ctx.fill();
        ctx.beginPath(); ctx.arc(lp.x,lp.y,9,0,Math.PI*2); ctx.strokeStyle=pos?'rgba(34,197,94,.35)':'rgba(239,68,68,.35)'; ctx.lineWidth=2; ctx.stroke();

        // ── Hover crosshair ──
        canvas._pts = pts; canvas._data = data;
        canvas._mn = mn; canvas._mx = mx;
        canvas._pos = pos; canvas._pad = pad;
        canvas._cW = cW; canvas._cH = cH;
        canvas._W = W; canvas._H = H;
        canvas.onmousemove = (e) => {
            const br = canvas.getBoundingClientRect();
            const mx2 = (e.clientX-br.left)*(canvas.width/br.width/dpr);
            const idx = Math.round(((mx2-pad.l)/cW)*(data.length-1));
            if(idx<0||idx>=data.length) return;
            const p = pts[idx]; const val = data[idx];
            // redraw
            Chart.detailed(canvas,[...data],pos,symbol);
            // crosshair
            const ctx2=canvas.getContext('2d');
            ctx2.save();
            ctx2.setLineDash([4,4]);
            ctx2.strokeStyle='rgba(100,116,139,.3)'; ctx2.lineWidth=1;
            ctx2.beginPath(); ctx2.moveTo(p.x,pad.t); ctx2.lineTo(p.x,H-pad.b); ctx2.stroke();
            ctx2.beginPath(); ctx2.moveTo(pad.l,p.y); ctx2.lineTo(W-pad.r,p.y); ctx2.stroke();
            ctx2.restore();
            ctx2.beginPath(); ctx2.arc(p.x,p.y,5,0,Math.PI*2);
            ctx2.fillStyle=pos?'#22c55e':'#ef4444'; ctx2.fill();
            // tooltip
            const tt=document.getElementById('chart-tooltip');
            const cr=canvas.getBoundingClientRect();
            tt.style.display='block';
            tt.style.left=(cr.left+p.x*(cr.width/canvas.width*dpr)+12)+'px';
            tt.style.top=(cr.top+p.y*(cr.height/canvas.height*dpr)-24)+'px';
            tt.innerHTML=`<span style="color:var(--muted);font-size:11px">idx ${idx+1}</span><br><span style="color:white;font-weight:700">$${val.toFixed(2)}</span>`;
        };
        canvas.onmouseleave = () => {
            document.getElementById('chart-tooltip').style.display='none';
            Chart.detailed(canvas,[...data],pos,symbol);
        };
    }
};

