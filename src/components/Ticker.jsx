import React from 'react';
const T=[{n:'IBOV',v:'170.331',d:'−2.22%',p:false},{n:'S&P 500',v:'7.554',d:'−0.74%',p:false},{n:'USD/BRL',v:'5,0600',d:'+0.85%',p:true},{n:'BITCOIN',v:'$63.790',d:'−0.35%',p:false},{n:'BRENT',v:'$94.85',d:'−0.14%',p:false},{n:'VIX',v:'16.50',d:'+7.70%',p:true},{n:'SELIC',v:'14.50%',d:'a.a.',p:null},{n:'PETR4',v:'R$41.25',d:'−0.77%',p:false},{n:'ITUB4',v:'R$33.71',d:'+0.62%',p:true},{n:'VALE3',v:'R$81.79',d:'−3.78%',p:false},{n:'WEGE3',v:'R$54.04',d:'+1.05%',p:true}];
export default function Ticker(){
  const items=[...T,...T];
  return(
    <section id="ticker" style={{overflow:'hidden',borderBottom:'0.5px solid var(--border)',background:'var(--surface)',padding:'8px 0'}}>
      <style>{`.tk{display:flex;animation:tick 34s linear infinite;width:max-content}.tk:hover{animation-play-state:paused}`}</style>
      <div className="tk">
        {items.map((t,i)=>(
          <div key={i} style={{display:'flex',alignItems:'center',gap:7,padding:'0 22px',borderRight:'0.5px solid var(--border)',whiteSpace:'nowrap'}}>
            <span style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:500,color:'var(--text-3)',letterSpacing:'0.05em'}}>{t.n}</span>
            <span style={{fontFamily:'var(--mono)',fontSize:12,color:'var(--text)'}}>{t.v}</span>
            <span style={{fontFamily:'var(--mono)',fontSize:11,fontWeight:500,color:t.p===null?'var(--text-3)':t.p?'var(--green)':'var(--red)'}}>{t.d}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
