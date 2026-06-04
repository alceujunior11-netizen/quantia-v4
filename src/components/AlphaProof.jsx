import React, { useEffect, useRef, useState } from 'react';

function Chart() {
  const ref = useRef();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const cvs = ref.current; if(!cvs) return;
    const ctx = cvs.getContext('2d');
    const W=cvs.width, H=cvs.height;
    const pad={t:24,r:24,b:48,l:52};
    const cW=W-pad.l-pad.r, cH=H-pad.t-pad.b;

    const cdi = Array.from({length:60},(_,i)=>100+(i/59)*14.2);
    const cart = [100,99.5,101,100.2,102.1,101.4,103.2,102.8,104.5,103.9,106,105.2,
      107.4,106.8,109,108.1,111.5,110.2,113.8,112.4,117,115.5,120.3,118.6,122.8,
      120.9,124.5,122.1,126.8,124.5,128.9,126.3,131.2,128.8,133.5,130.9,135.8,
      133.1,131,129.5,132.4,130.8,133.9,132.1,135.6,133.5,136.8,134.5,132.8,
      130.2,133.5,131.9,134.8,133.2,136.1,134.5,137.2,135.6,138.1,136.4];

    const all=[...cdi,...cart];
    const minV=Math.min(...all)-1, maxV=Math.max(...all)+1;
    const toX=i=>pad.l+(i/(cdi.length-1))*cW;
    const toY=v=>pad.t+cH-((v-minV)/(maxV-minV))*cH;

    // Labels eixo Y
    const yLabels=[100,110,120,130,140];

    let f=0, T=100;
    function draw() {
      ctx.clearRect(0,0,W,H);
      const p=Math.min(f/T,1);
      const n=Math.max(2,Math.floor(p*cdi.length));

      // Grid
      yLabels.forEach(v=>{
        const y=toY(v);
        ctx.strokeStyle='rgba(0,0,0,0.05)'; ctx.lineWidth=0.5;
        ctx.beginPath(); ctx.moveTo(pad.l,y); ctx.lineTo(W-pad.r,y); ctx.stroke();
        ctx.fillStyle='var(--text-3)||#B0ADA6';
        ctx.font=`10px 'DM Mono'`; ctx.textAlign='right';
        ctx.fillStyle='rgba(0,0,0,0.3)';
        ctx.fillText(v, pad.l-8, y+3.5);
      });

      // CDI
      ctx.beginPath();
      ctx.moveTo(toX(0),toY(cdi[0]));
      for(let i=1;i<n;i++) ctx.lineTo(toX(i),toY(cdi[i]));
      ctx.strokeStyle='#4B6CB7'; ctx.lineWidth=1.5;
      ctx.setLineDash([5,4]); ctx.stroke(); ctx.setLineDash([]);

      // Carteira fill
      ctx.beginPath();
      ctx.moveTo(toX(0),toY(cart[0]));
      for(let i=1;i<n;i++){
        const a=cart[i-1],b=cart[i],x0=toX(i-1),x1=toX(i),y0=toY(a),y1=toY(b),mx=(x0+x1)/2;
        ctx.bezierCurveTo(mx,y0,mx,y1,x1,y1);
      }
      const lx=toX(n-1), ly=toY(cart[n-1]);
      ctx.lineTo(lx,toY(minV)); ctx.lineTo(toX(0),toY(minV)); ctx.closePath();
      const g=ctx.createLinearGradient(0,pad.t,0,H-pad.b);
      g.addColorStop(0,'rgba(32,201,151,0.16)'); g.addColorStop(1,'rgba(32,201,151,0)');
      ctx.fillStyle=g; ctx.fill();

      // Carteira linha
      ctx.beginPath();
      ctx.moveTo(toX(0),toY(cart[0]));
      for(let i=1;i<n;i++){
        const a=cart[i-1],b=cart[i],x0=toX(i-1),x1=toX(i),y0=toY(a),y1=toY(b),mx=(x0+x1)/2;
        ctx.bezierCurveTo(mx,y0,mx,y1,x1,y1);
      }
      ctx.strokeStyle='#20C997'; ctx.lineWidth=2.5; ctx.stroke();

      // Dot final
      ctx.beginPath(); ctx.arc(lx,ly,5,0,Math.PI*2); ctx.fillStyle='#20C997'; ctx.fill();
      ctx.beginPath(); ctx.arc(lx,ly,10,0,Math.PI*2); ctx.fillStyle='rgba(32,201,151,0.18)'; ctx.fill();

      if(f<T){f++;requestAnimationFrame(draw);}
      else setDone(true);
    }
    const t=setTimeout(()=>requestAnimationFrame(draw),200);
    return()=>clearTimeout(t);
  },[]);

  return (
    <div style={{position:'relative',border:'0.5px solid var(--border)',borderRadius:'var(--r-lg)',background:'var(--surface)',overflow:'hidden'}}>
      {/* Toolbar */}
      <div style={{padding:'14px 20px',borderBottom:'0.5px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',gap:18}}>
          {[['#20C997','Carteira QuantIA'],['#4B6CB7','CDI']].map(([c,l])=>(
            <div key={l} style={{display:'flex',alignItems:'center',gap:7}}>
              <div style={{width:22,height:l.includes('CDI')?1.5:2.5,background:c,borderRadius:2,
                backgroundImage:l.includes('CDI')?`repeating-linear-gradient(90deg,${c} 0,${c} 5px,transparent 5px,transparent 9px)`:undefined}} />
              <span style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-2)'}}>{l}</span>
            </div>
          ))}
        </div>
        <div style={{display:'flex',gap:5}}>
          {['3M','6M','1A','2A','5A'].map(p=>(
            <button key={p} style={{fontFamily:'var(--sans)',fontSize:11,padding:'4px 9px',borderRadius:5,background:p==='1A'?'var(--green)':'transparent',color:p==='1A'?'#fff':'var(--text-3)',border:p==='1A'?'none':'0.5px solid var(--border)',cursor:'pointer'}}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <canvas ref={ref} width={720} height={280} style={{width:'100%',height:'auto',display:'block'}} />

      {/* blur eixo X */}
      <div style={{position:'absolute',bottom:0,left:0,right:0,height:50,background:'linear-gradient(transparent,var(--surface))',pointerEvents:'none'}} />

      {/* Alpha badge */}
      {done && (
        <div style={{position:'absolute',top:60,right:32,padding:'12px 18px',background:'var(--card)',border:'0.5px solid var(--border-md)',borderRadius:'var(--r-lg)',animation:'rise 0.5s var(--ease) both'}}>
          <div style={{fontFamily:'var(--sans)',fontSize:10,color:'var(--text-3)',letterSpacing:'0.09em',marginBottom:4}}>ALPHA VS CDI</div>
          <div style={{fontFamily:'var(--serif)',fontSize:28,fontWeight:700,color:'var(--green)',lineHeight:1}}>+15.89 p.p.</div>
        </div>
      )}

      {/* Disclaimer + lock */}
      <div style={{padding:'10px 20px',borderTop:'0.5px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <span style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)'}}>Backtest histórico · Resultados passados não garantem retornos futuros</span>
        <div style={{display:'flex',alignItems:'center',gap:5}}>
          <span style={{fontSize:12}}>🔒</span>
          <span style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)'}}>Dados completos na plataforma</span>
        </div>
      </div>
    </div>
  );
}

export default function AlphaProof() {
  return (
    <section id="alpha" style={{padding:'80px 48px',background:'var(--bg)'}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 2.2fr',gap:64,alignItems:'center'}}>
        <div>
          <div style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:600,letterSpacing:'0.12em',color:'var(--green)',marginBottom:12}}>PROVA DE RESULTADO</div>
          <h2 style={{fontFamily:'var(--serif)',fontSize:'clamp(28px,3vw,40px)',fontWeight:700,lineHeight:1.12,color:'var(--text)',marginBottom:18}}>
            Veja o que acontece quando uma carteira é gerida por modelo.
          </h2>
          <p style={{fontFamily:'var(--sans)',fontSize:15,color:'var(--text-2)',lineHeight:1.72,marginBottom:28}}>
            O simulador compara sua composição atual contra o CDI e o Ibovespa. O gap que aparece no gráfico é o alpha que você deixa na mesa sem um sistema quantitativo.
          </p>
          <div style={{padding:'16px 20px',background:'var(--green-bg)',border:'0.5px solid var(--green-border)',borderRadius:'var(--r)',marginBottom:28}}>
            <div style={{fontFamily:'var(--serif)',fontSize:36,fontWeight:700,color:'var(--green)',lineHeight:1,marginBottom:4}}>+15.89 p.p.</div>
            <div style={{fontFamily:'var(--sans)',fontSize:12,color:'var(--green)',opacity:0.8}}>alpha médio · carteiras otimizadas · 12 meses</div>
          </div>
          <button style={{fontFamily:'var(--sans)',fontSize:13,fontWeight:500,color:'#fff',background:'var(--green)',border:'none',borderRadius:'var(--r)',padding:'11px 22px',transition:'opacity 0.15s'}}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.82'}
            onMouseLeave={e=>e.currentTarget.style.opacity='1'}
          >Simular minha carteira →</button>
        </div>
        <Chart />
      </div>
    </section>
  );
}
