// ═══════════════════════════════════════════════════════════════
// FORMAT HELPERS
// ═══════════════════════════════════════════════════════════════
const fmt = {
    price: v => `$${(v||0).toFixed(2)}`,
    pct:   v => { const s=(v||0)>=0?'+':''; return `${s}${(v||0).toFixed(2)}%` },
    chg:   (d,dp) => { const s=(d||0)>=0?'+':''; return `${s}${(d||0).toFixed(2)} (${s}${(dp||0).toFixed(2)}%)` },
    vol:   v => { if(!v)return'N/A'; if(v>=1e9)return`${(v/1e9).toFixed(2)}B`; if(v>=1e6)return`${(v/1e6).toFixed(2)}M`; if(v>=1e3)return`${(v/1e3).toFixed(1)}K`; return String(v) },
    time:  d => d.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})
};

function gainColor(pos){ return pos ? 'color:var(--gain)' : 'color:var(--loss)' }
function gainBg(pos){ return pos ? 'rgba(34,197,94,.08)' : 'rgba(239,68,68,.08)' }
function gainBorder(pos){ return pos ? 'rgba(34,197,94,.18)' : 'rgba(239,68,68,.18)' }

