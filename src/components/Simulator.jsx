import React, { useState } from 'react';
const PROFILES = ['Neutro','Conservador','Dividendos','Crescimento','Value'];

export default function Simulator() {
  const [p,setP]=useState('Neutro');
  const [a1,setA1]=useState(10);
  const [a2,setA2]=useState(20);
  const [a3,setA3]=useState(40);
  const [h,setH]=useState('longo');
  const [gate,setGate]=useState(false);

  const Slider=({label,val,set,min,max,suf})=>(
    <div style={{marginBottom:20}}>
      <div style={{display:'flex',justifyContent:'space-between',marginBottom:7}}>
        <span style={{fontFamily:'var(--sans)',fontSize:12,color:'var(--text-2)'}}>{label}</span>
        <span style={{fontFamily:'var(--mono)',fontSize:12,fontWeight:500,color:'var(--text)'}}>{val}{suf}</span>
      </div>
      <div style={{position:'relative',height:20,display:'flex',alignItems:'center'}}>
        <div style={{position:'absolute',width:'100%',height:3,background:'var(--border-md)',borderRadius:2}}>
          <div style={{width:`${((val-min)/(max-min))*100}%`,height:'100%',background:'var(--green)',borderRadius:2,transition:'width 0.1s'}}/>
        </div>
        <input type="range" min={min} max={max} value={val} onChange={e=>set(+e.target.value)}
          style={{position:'absolute',width:'100%',opacity:0,cursor:'pointer',height:20}}/>
      </div>
    </div>
  );

  return (
    <section id="simulator" style={{padding:'80px 48px',background:'var(--surface)'}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:72,alignItems:'center'}}>
        <div>
          <div style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:600,letterSpacing:'0.12em',color:'var(--green)',marginBottom:12}}>ESTÚDIO DE CARTEIRA</div>
          <h2 style={{fontFamily:'var(--serif)',fontSize:'clamp(28px,3vw,42px)',fontWeight:700,lineHeight:1.1,color:'var(--text)',marginBottom:18}}>
            Configure.<br/>A IA otimiza o resto.
          </h2>
          <p style={{fontFamily:'var(--sans)',fontSize:15,color:'var(--text-2)',lineHeight:1.72,marginBottom:32}}>
            Perfil, restrições de concentração, horizonte. A QuantIA calcula a alocação ótima e entrega o plano de rebalanceamento com racional auditável para cada posição.
          </p>
          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            {['5 perfis de investidor','Restrições por ativo e por setor','Horizonte de investimento','Capital disponível para rebalanceamento','Explainability completa por posição'].map((item,i)=>(
              <div key={i} style={{display:'flex',gap:12,alignItems:'flex-start'}}>
                <div style={{width:18,height:18,borderRadius:'50%',background:'var(--green-bg)',border:'0.5px solid var(--green-border)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:1}}>
                  <span style={{fontSize:9,color:'var(--green)',fontWeight:700}}>✓</span>
                </div>
                <span style={{fontFamily:'var(--sans)',fontSize:14,color:'var(--text-2)',lineHeight:1.5}}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card configurador */}
        <div style={{border:'0.5px solid var(--border-md)',borderRadius:'var(--r-lg)',background:'var(--card)',overflow:'hidden'}}>
          <div style={{padding:'14px 20px',borderBottom:'0.5px solid var(--border)',background:'var(--surface)',display:'flex',alignItems:'center',gap:8}}>
            <div style={{width:7,height:7,borderRadius:'50%',background:'var(--green)',animation:'dot 2s infinite'}}/>
            <span style={{fontFamily:'var(--sans)',fontSize:13,fontWeight:500,color:'var(--text)'}}>Configuração da Análise</span>
          </div>
          <div style={{padding:'24px 22px'}}>
            {/* Perfil */}
            <div style={{marginBottom:24}}>
              <div style={{fontFamily:'var(--sans)',fontSize:10,color:'var(--text-3)',letterSpacing:'0.09em',marginBottom:10}}>PERFIL DO INVESTIDOR</div>
              <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                {PROFILES.map(pr=>(
                  <button key={pr} onClick={()=>setP(pr)} style={{fontFamily:'var(--sans)',fontSize:12,fontWeight:p===pr?500:400,padding:'5px 13px',borderRadius:20,border:p===pr?'0.5px solid var(--green-border)':'0.5px solid var(--border-md)',background:p===pr?'var(--green-bg)':'transparent',color:p===pr?'var(--green)':'var(--text-2)',cursor:'pointer',transition:'all 0.15s'}}>{pr}</button>
                ))}
              </div>
            </div>
            <Slider label="Máx. ativos na carteira" val={a1} set={setA1} min={3} max={20} suf=" ativos"/>
            <Slider label="Máx. por ativo" val={a2} set={setA2} min={5} max={50} suf="%"/>
            <Slider label="Máx. por setor" val={a3} set={setA3} min={10} max={80} suf="%"/>
            {/* Horizonte */}
            <div style={{marginBottom:24}}>
              <div style={{fontFamily:'var(--sans)',fontSize:10,color:'var(--text-3)',letterSpacing:'0.09em',marginBottom:10}}>HORIZONTE</div>
              <div style={{display:'flex',gap:8}}>
                {[{k:'curto',l:'Curto (< 2a)'},{k:'longo',l:'Longo (5a+)'}].map(hh=>(
                  <button key={hh.k} onClick={()=>setH(hh.k)} style={{flex:1,fontFamily:'var(--sans)',fontSize:12,fontWeight:h===hh.k?500:400,padding:'8px',borderRadius:'var(--r)',border:h===hh.k?'0.5px solid var(--green-border)':'0.5px solid var(--border-md)',background:h===hh.k?'var(--green-bg)':'transparent',color:h===hh.k?'var(--green)':'var(--text-2)',cursor:'pointer',transition:'all 0.15s'}}>{hh.l}</button>
                ))}
              </div>
            </div>
            {/* CTA gate */}
            <button onClick={()=>setGate(true)} style={{width:'100%',fontFamily:'var(--sans)',fontSize:14,fontWeight:500,color:'#fff',background:'var(--green)',border:'none',borderRadius:'var(--r)',padding:'13px',transition:'opacity 0.15s',display:'flex',alignItems:'center',justifyContent:'space-between'}}
              onMouseEnter={e=>e.currentTarget.style.opacity='0.82'}
              onMouseLeave={e=>e.currentTarget.style.opacity='1'}
            >
              <div style={{textAlign:'left'}}>
                <div>Calcular recomendações</div>
                <div style={{fontSize:11,fontWeight:400,opacity:0.8,marginTop:2}}>A QuantIA analisa e propõe rebalanceamento</div>
              </div>
              <span style={{fontSize:18}}>→</span>
            </button>
            {gate && (
              <div style={{marginTop:14,padding:'16px',border:'0.5px solid var(--border-md)',borderRadius:'var(--r)',background:'var(--surface)',animation:'rise 0.35s var(--ease) both'}}>
                <p style={{fontFamily:'var(--sans)',fontSize:13,color:'var(--text-2)',lineHeight:1.6,marginBottom:12}}>
                  Para ver as recomendações da IA para o perfil <strong style={{color:'var(--text)'}}>{p}</strong>, crie sua conta. Os primeiros 14 dias são completos.
                </p>
                <button style={{fontFamily:'var(--sans)',fontSize:13,fontWeight:500,color:'#fff',background:'var(--text)',border:'none',borderRadius:'var(--r)',padding:'9px 18px',cursor:'pointer'}}>
                  Criar conta grátis — 14 dias →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
