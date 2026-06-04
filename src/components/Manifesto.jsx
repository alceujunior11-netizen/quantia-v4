import React from 'react';
const STATS=[
  {v:'+15.89',u:'p.p.',l:'alpha médio sobre o CDI · carteiras otimizadas · 12 meses',c:'var(--green)'},
  {v:'R$ 2.4B',u:'+',l:'patrimônio monitorado na plataforma',c:'var(--text)'},
  {v:'487',u:'',l:'ativos cobertos · atualização intraday',c:'var(--text)'},
  {v:'< 90s',u:'',l:'da carteira importada ao plano executável',c:'var(--text)'},
];
export default function Manifesto(){
  return(
    <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',background:'var(--surface)'}}>
      {STATS.map((s,i)=>(
        <div key={i} style={{padding:'36px 40px',borderRight:i<3?'0.5px solid var(--border)':'none',display:'flex',flexDirection:'column',justifyContent:'center'}}>
          <div style={{display:'flex',alignItems:'baseline',gap:4,marginBottom:8}}>
            <span style={{fontFamily:'var(--serif)',fontSize:40,fontWeight:700,color:s.c,lineHeight:1}}>{s.v}</span>
            {s.u&&<span style={{fontFamily:'var(--serif)',fontSize:22,fontWeight:700,color:s.c}}>{s.u}</span>}
          </div>
          <span style={{fontFamily:'var(--sans)',fontSize:12,color:'var(--text-3)',lineHeight:1.55}}>{s.l}</span>
        </div>
      ))}
    </div>
  );
}
