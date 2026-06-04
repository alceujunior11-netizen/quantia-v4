import React, { useState } from 'react';
const P=[
  {n:'01',title:'Concentração que você não vê',stat:'76%',sub:'das carteiras',body:'Mais de 40% em um único setor — sem perceber. O risco está lá. Apenas não aparece no extrato.',tag:'EXPOSIÇÃO'},
  {n:'02',title:'Diversificação que não protege',stat:'ρ > 0.8',sub:'correlação real',body:'Dez ativos que se comportam como um. Na próxima queda, caem juntos. A correlação não mente.',tag:'CORRELAÇÃO'},
  {n:'03',title:'Alpha que você paga sem saber',stat:'−3.2%',sub:'ao ano, em média',body:'O custo invisível de decisões sem modelo. Imperceptível mês a mês. Devastador em cinco anos.',tag:'VIÉS'},
  {n:'04',title:'Regime que você ignora',stat:'38/100',sub:'Risk-Off · hoje',body:'O mercado muda de regime. A carteira certa em Risk-On sangra em Risk-Off. Sem Barômetro™, você opera no escuro.',tag:'REGIME'},
];
export default function Problems() {
  const [h,setH]=useState(null);
  return(
    <section style={{padding:'80px 48px',background:'var(--surface)'}}>
      <div style={{maxWidth:580,marginBottom:56}}>
        <div style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:600,letterSpacing:'0.12em',color:'var(--amber)',marginBottom:12}}>O DIAGNÓSTICO</div>
        <h2 style={{fontFamily:'var(--serif)',fontSize:'clamp(28px,3.5vw,44px)',fontWeight:700,lineHeight:1.1,color:'var(--text)',marginBottom:16}}>
          Sua carteira tem problemas<br/>que você ainda não viu.
        </h2>
        <p style={{fontFamily:'var(--sans)',fontSize:16,color:'var(--text-2)',lineHeight:1.7}}>
          Não por negligência. Por ausência de ferramenta adequada.
        </p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        {P.map(p=>(
          <div key={p.n}
            onMouseEnter={()=>setH(p.n)} onMouseLeave={()=>setH(null)}
            style={{
              padding:'28px 30px',
              border:h===p.n?'0.5px solid var(--amber-border)':'0.5px solid var(--border)',
              borderRadius:'var(--r-lg)',
              background:h===p.n?'var(--amber-bg)':'var(--card)',
              transition:'all 0.2s var(--ease)',cursor:'default',
            }}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
              <span style={{fontFamily:'var(--sans)',fontSize:10,color:'var(--text-3)',letterSpacing:'0.09em'}}>{p.n}</span>
              <span style={{fontFamily:'var(--sans)',fontSize:10,fontWeight:600,letterSpacing:'0.08em',color:'var(--amber)',border:'0.5px solid var(--amber-border)',background:'var(--amber-bg)',borderRadius:4,padding:'3px 9px'}}>{p.tag}</span>
            </div>
            <div style={{fontFamily:'var(--serif)',fontSize:46,fontWeight:700,color:h===p.n?'var(--amber)':'var(--text-3)',lineHeight:1,marginBottom:4,transition:'color 0.2s'}}>{p.stat}</div>
            <div style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)',marginBottom:14,letterSpacing:'0.04em'}}>{p.sub}</div>
            <div style={{fontFamily:'var(--serif)',fontSize:18,fontWeight:600,color:'var(--text)',marginBottom:8}}>{p.title}</div>
            <p style={{fontFamily:'var(--sans)',fontSize:13,color:'var(--text-2)',lineHeight:1.65}}>{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
