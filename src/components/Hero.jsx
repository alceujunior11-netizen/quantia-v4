import React, { useEffect, useRef, useState } from 'react';

/* Linha animada abstrata — não é gráfico de plataforma, é arte */
function AbstractLine() {
  const ref = useRef();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const cvs = ref.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const W = cvs.width, H = cvs.height;

    // Duas curvas: uma flat (CDI), uma que escapa para cima
    const flat = Array.from({length:80},(_,i)=>({ x:(i/79)*W, y: H*0.72 - (i/79)*(H*0.08) }));
    const curve = [
      ...Array.from({length:40},(_,i)=>({ x:(i/79)*W, y: H*0.72 - (i/79)*(H*0.06) + (Math.sin(i*0.3)*4) })),
      ...Array.from({length:40},(_,i)=>({
        x:((i+40)/79)*W,
        y: H*0.72 - ((i+40)/79)*(H*0.06) - (i*i*0.12) + (Math.sin(i*0.4)*3)
      })),
    ];

    let f = 0, T = 110;
    function draw() {
      ctx.clearRect(0,0,W,H);
      const p = Math.min(f/T, 1);
      const n = Math.max(2, Math.floor(p * 80));

      // flat line — cinza suave
      ctx.beginPath();
      ctx.moveTo(flat[0].x, flat[0].y);
      for (let i=1;i<n;i++) ctx.lineTo(flat[i].x, flat[i].y);
      ctx.strokeStyle = 'var(--border-md)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5,5]); ctx.stroke(); ctx.setLineDash([]);

      // curve — verde, escapa
      if(n>1) {
        ctx.beginPath();
        ctx.moveTo(curve[0].x, curve[0].y);
        for(let i=1;i<n;i++){
          const a=curve[i-1],b=curve[i],mx=(a.x+b.x)/2;
          ctx.bezierCurveTo(mx,a.y,mx,b.y,b.x,b.y);
        }
        // fill
        const last = curve[n-1];
        ctx.lineTo(last.x, H*0.72+20);
        ctx.lineTo(curve[0].x, H*0.72+20);
        ctx.closePath();
        const g = ctx.createLinearGradient(0,0,0,H);
        g.addColorStop(0,'rgba(32,201,151,0.14)');
        g.addColorStop(1,'rgba(32,201,151,0)');
        ctx.fillStyle=g; ctx.fill();

        ctx.beginPath();
        ctx.moveTo(curve[0].x, curve[0].y);
        for(let i=1;i<n;i++){
          const a=curve[i-1],b=curve[i],mx=(a.x+b.x)/2;
          ctx.bezierCurveTo(mx,a.y,mx,b.y,b.x,b.y);
        }
        ctx.strokeStyle='#20C997'; ctx.lineWidth=2.5; ctx.stroke();

        // dot pulsante
        ctx.beginPath(); ctx.arc(last.x,last.y,5,0,Math.PI*2);
        ctx.fillStyle='#20C997'; ctx.fill();
        if(p>=1){
          ctx.beginPath(); ctx.arc(last.x,last.y,10,0,Math.PI*2);
          ctx.fillStyle='rgba(32,201,151,0.18)'; ctx.fill();
        }
      }

      if(f<T){ f++; requestAnimationFrame(draw); }
      else setDone(true);
    }
    const t = setTimeout(()=>requestAnimationFrame(draw), 600);
    return ()=>clearTimeout(t);
  }, []);

  return (
    <div style={{ position:'relative', width:'100%' }}>
      <canvas ref={ref} width={640} height={300} style={{ width:'100%', height:'auto', display:'block' }} />
      {/* blur no eixo X — esconde dados */}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:60, background:'linear-gradient(transparent,var(--surface))', pointerEvents:'none' }} />
      {/* label flutuante */}
      {done && (
        <div style={{
          position:'absolute', top:24, right:32,
          padding:'14px 18px',
          background:'var(--surface)',
          border:'0.5px solid var(--border-md)',
          borderRadius:'var(--r-lg)',
          animation:'rise 0.5s var(--ease) both',
        }}>
          <div style={{ fontFamily:'var(--sans)', fontSize:10, color:'var(--text-3)', letterSpacing:'0.09em', marginBottom:5 }}>ALPHA GERADO · 12 MESES</div>
          <div style={{ fontFamily:'var(--serif)', fontSize:34, fontWeight:700, color:'var(--green)', lineHeight:1 }}>+15.89<span style={{fontSize:18}}> p.p.</span></div>
          <div style={{ fontFamily:'var(--sans)', fontSize:11, color:'var(--text-3)', marginTop:4 }}>acima do CDI</div>
        </div>
      )}
      {/* lock */}
      {done && (
        <div style={{
          position:'absolute', bottom:18, left:'50%', transform:'translateX(-50%)',
          display:'flex', alignItems:'center', gap:6,
          padding:'6px 14px',
          background:'var(--card)',
          border:'0.5px solid var(--border)',
          borderRadius:20,
          animation:'in 0.4s 0.4s ease both', opacity:0, animationFillMode:'forwards',
          whiteSpace:'nowrap',
        }}>
          <span style={{fontSize:12}}>🔒</span>
          <span style={{ fontFamily:'var(--sans)', fontSize:11, color:'var(--text-3)' }}>Dados completos desbloqueados na plataforma</span>
        </div>
      )}
    </div>
  );
}

export default function Hero() {
  const [phase, setPhase] = useState(0);
  // animação escalonada do copy
  useEffect(()=>{
    const ids = [
      setTimeout(()=>setPhase(1), 100),
      setTimeout(()=>setPhase(2), 280),
      setTimeout(()=>setPhase(3), 460),
      setTimeout(()=>setPhase(4), 640),
    ];
    return ()=>ids.forEach(clearTimeout);
  },[]);

  const anim = (n, delay=0) => ({
    opacity: phase >= n ? 1 : 0,
    transform: phase >= n ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.7s ${delay}ms var(--ease), transform 0.7s ${delay}ms var(--ease)`,
  });

  return (
    <section id="hero" style={{
      background:'var(--surface)',
      borderBottom:'0.5px solid var(--border)',
      display:'grid',
      gridTemplateColumns:'1fr 1fr',
      minHeight:'calc(100vh - 56px)',
      maxHeight:800,
    }}>

      {/* ── LEFT — copy ── */}
      <div style={{
        padding:'80px 64px 80px 48px',
        display:'flex', flexDirection:'column', justifyContent:'center',
        borderRight:'0.5px solid var(--border)',
      }}>

        {/* eyebrow — estado atual do mercado, seco */}
        <div style={{ ...anim(1), display:'flex', alignItems:'center', gap:8, marginBottom:36 }}>
          <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--green)', animation:'dot 2.4s infinite' }} />
          <span style={{ fontFamily:'var(--sans)', fontSize:11, fontWeight:500, letterSpacing:'0.10em', color:'var(--text-3)' }}>
            B3 ABERTA · HOJE · {new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'}).toUpperCase()}
          </span>
        </div>

        {/* headline — editorial, sem jargão de fintech */}
        <h1 style={{
          ...anim(2),
          fontFamily:'var(--serif)',
          fontSize:'clamp(44px,4.8vw,66px)',
          fontWeight:700,
          lineHeight:1.05,
          letterSpacing:'-0.01em',
          color:'var(--text)',
          marginBottom:28,
        }}>
          A carteira que<br />
          você tem não é<br />
          a carteira que<br />
          <em style={{ fontStyle:'italic', color:'var(--green)' }}>você deveria ter.</em>
        </h1>

        {/* sub — uma frase, sem lista */}
        <p style={{
          ...anim(3),
          fontFamily:'var(--sans)',
          fontSize:17,
          color:'var(--text-2)',
          lineHeight:1.68,
          maxWidth:400,
          marginBottom:44,
        }}>
          Risco oculto. Diversificação ilusória. Alpha desperdiçado.
          A QuantIA enxerga o que os olhos não veem.
        </p>

        {/* CTAs */}
        <div style={{ ...anim(4), display:'flex', gap:12, flexWrap:'wrap', marginBottom:56 }}>
          <button style={{
            fontFamily:'var(--sans)', fontSize:15, fontWeight:500,
            color:'#fff', background:'var(--text)', border:'none',
            borderRadius:'var(--r)', padding:'14px 30px',
            transition:'opacity 0.15s', letterSpacing:'0.01em',
          }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.76'}
            onMouseLeave={e=>e.currentTarget.style.opacity='1'}
          >
            Descobrir agora — grátis
          </button>
          <button style={{
            fontFamily:'var(--sans)', fontSize:15,
            color:'var(--text-2)', background:'transparent',
            border:'0.5px solid var(--border-md)', borderRadius:'var(--r)',
            padding:'14px 26px', transition:'all 0.15s',
          }}
            onMouseEnter={e=>{e.currentTarget.style.color='var(--text)';e.currentTarget.style.borderColor='var(--border-md)';e.currentTarget.style.background='var(--bg-warm)';}}
            onMouseLeave={e=>{e.currentTarget.style.color='var(--text-2)';e.currentTarget.style.background='transparent';}}
          >
            Ver demonstração →
          </button>
        </div>

        {/* credenciais — mínimas, sem exagero */}
        <div style={{
          ...anim(4),
          display:'flex', gap:40,
          paddingTop:28,
          borderTop:'0.5px solid var(--border)',
        }}>
          {[
            { n:'14 dias', l:'gratuitos · sem cartão' },
            { n:'487', l:'ativos cobertos' },
            { n:'CVM', l:'compliant' },
          ].map(s=>(
            <div key={s.n}>
              <div style={{ fontFamily:'var(--serif)', fontSize:22, fontWeight:700, color:'var(--text)', lineHeight:1, marginBottom:4 }}>{s.n}</div>
              <div style={{ fontFamily:'var(--sans)', fontSize:11, color:'var(--text-3)' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT — gráfico abstrato, sem UI de plataforma ── */}
      <div style={{
        display:'flex', flexDirection:'column', justifyContent:'center',
        padding:'60px 48px 0',
        background:'var(--bg)',
        position:'relative', overflow:'hidden',
      }}>
        {/* label topo — mínimo */}
        <div style={{ fontFamily:'var(--sans)', fontSize:11, color:'var(--text-3)', letterSpacing:'0.09em', marginBottom:20, animation:'in 0.6s 0.4s ease both', opacity:0, animationFillMode:'forwards' }}>
          EVOLUÇÃO COMPARADA · BASE 100 · 12 MESES
        </div>
        <AbstractLine />
      </div>
    </section>
  );
}
