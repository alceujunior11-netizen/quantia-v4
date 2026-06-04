import React, { useState } from 'react';

const VAULT = [
  {
    id:'barometro', label:'Barômetro™',
    eyebrow:'INDICADOR PROPRIETÁRIO',
    headline:'Um número. Cinco regimes. O mercado inteiro sintetizado.',
    body:'O Barômetro™ combina seis variáveis em um único score de 0 a 100 — e nomeia o regime exato em que o mercado se encontra. Cada transição vem com drivers identificados e racional auditável.',
    locked:'Score atual e histórico de regime disponíveis na plataforma',
    preview:() => (
      <div style={{padding:'24px',display:'flex',flexDirection:'column',alignItems:'center',gap:20}}>
        <svg width="160" height="90" viewBox="0 0 160 90">
          <path d="M12 80 A68 68 0 0 1 148 80" fill="none" stroke="var(--border-md)" strokeWidth="10" strokeLinecap="round"/>
          <path d="M12 80 A68 68 0 0 1 148 80" fill="none" stroke="var(--amber)" strokeWidth="10" strokeLinecap="round"
            strokeDasharray="213" strokeDashoffset="128"/>
          <text x="80" y="68" textAnchor="middle" fill="var(--amber)"
            style={{fontFamily:'var(--serif)',fontSize:28,fontWeight:700}}>38</text>
          <text x="80" y="82" textAnchor="middle" fill="var(--text-3)"
            style={{fontFamily:'var(--sans)',fontSize:9,letterSpacing:'0.06em'}}>/100</text>
        </svg>
        <div style={{display:'flex',gap:5,flexWrap:'wrap',justifyContent:'center'}}>
          {[['Pânico','#E85555'],['Risk-Off','#E6A817'],['Neutro','var(--border-md)'],['Risk-On','#20C997'],['Euforia','#17B589']].map(([r,c])=>(
            <span key={r} style={{fontFamily:'var(--sans)',fontSize:10,padding:'3px 9px',borderRadius:10,border:`0.5px solid ${r==='Risk-Off'?'var(--amber-border)':'var(--border)'}`,background:r==='Risk-Off'?'var(--amber-bg)':'transparent',color:r==='Risk-Off'?'var(--amber)':'var(--text-3)',fontWeight:r==='Risk-Off'?600:400}}>{r}</span>
          ))}
        </div>
        <div style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)',textAlign:'center'}}>Regime atual: <strong style={{color:'var(--amber)'}}>Risk-Off</strong> · 6 fatores · intraday</div>
      </div>
    ),
  },
  {
    id:'ranking', label:'Ranking',
    eyebrow:'487 ATIVOS · INTRADAY',
    headline:'Score multifatorial. Quatro classes. Critérios distintos para cada uma.',
    body:'Ações B3, BDRs, FIIs e Criptoativos rankeados com metodologias específicas. O score vai de 0 a 100 e é explicado fator a fator. Qualidade. Valuation. Solidez. Crescimento. Dividendos.',
    locked:'Ranking completo com filtros disponível na plataforma',
    preview:() => (
      <div style={{padding:'16px 18px'}}>
        {[{t:'PETR4',n:'Petrobras',s:82,r:'Risco baixo',c:'Petróleo'},{t:'BBAS3',n:'Banco do Brasil',s:77,r:'Risco baixo',c:'Financeiro'},{t:'VALE3',n:'Vale',s:77,r:'Risco baixo',c:'Mineração'}].map((a,i)=>(
          <div key={a.t} style={{display:'flex',alignItems:'center',gap:12,padding:'10px 0',borderBottom:i<2?'0.5px solid var(--border)':'none'}}>
            <span style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)',minWidth:20}}>#{i+1}</span>
            <div style={{flex:1}}>
              <div style={{fontFamily:'var(--sans)',fontSize:13,fontWeight:500,color:'var(--text)'}}>{a.t} <span style={{fontWeight:400,color:'var(--text-3)',fontSize:11}}>{a.n}</span></div>
              <div style={{fontFamily:'var(--sans)',fontSize:10,color:'var(--text-3)',marginTop:1}}>{a.c}</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontFamily:'var(--serif)',fontSize:24,fontWeight:700,color:'var(--green)',lineHeight:1}}>{a.s}</div>
              <div style={{fontFamily:'var(--sans)',fontSize:10,color:'var(--text-3)'}}>{a.r}</div>
            </div>
          </div>
        ))}
        <div style={{marginTop:12,padding:'8px',background:'var(--border)',borderRadius:'var(--r)',textAlign:'center'}}>
          <span style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)'}}>🔒 487 ativos · desbloqueie na plataforma</span>
        </div>
      </div>
    ),
  },
  {
    id:'insight', label:'Insight da IA',
    eyebrow:'ANÁLISE GERADA',
    headline:'A IA lê sua carteira e entrega uma tese. Não um relatório. Uma posição.',
    body:'Cada análise é específica para a sua composição atual. Extremos de qualidade identificados, oportunidades de valuation, contexto de mercado integrado. Auditável. Sem caixa preta.',
    locked:'Insights personalizados disponíveis após conectar sua carteira',
    preview:() => (
      <div style={{padding:'16px 18px'}}>
        <div style={{borderLeft:'2px solid var(--amber)',paddingLeft:14,paddingTop:10,paddingBottom:10,background:'var(--amber-bg)',borderRadius:'0 var(--r) var(--r) 0',marginBottom:14}}>
          <div style={{fontFamily:'var(--sans)',fontSize:10,color:'var(--amber)',letterSpacing:'0.08em',marginBottom:6,fontWeight:500}}>✦ ANÁLISE GERADA · HOJE</div>
          <p style={{fontFamily:'var(--serif)',fontSize:14,fontStyle:'italic',color:'var(--text)',lineHeight:1.5}}>"PETR4 lidera com score 83 — fundamentos sólidos e alinhados ao perfil value."</p>
        </div>
        {['PETR4 e TAEE11 representam os extremos de qualidade na carteira.','Valuation com desconto relevante em relação ao preço justo.','Regime Risk-Off recomenda postura defensiva.'].map((l,i)=>(
          <div key={i} style={{display:'flex',gap:8,marginBottom:7,fontSize:12,fontFamily:'var(--sans)',color:i===1?'var(--amber)':'var(--text-2)',lineHeight:1.5}}>
            <span style={{flexShrink:0,color:'var(--text-3)'}}>—</span>{l}
          </div>
        ))}
      </div>
    ),
  },
  {
    id:'simular', label:'Simular Impacto',
    eyebrow:'BACKTEST · COMPARAÇÃO',
    headline:'Adicione um ativo. Veja o impacto antes de executar.',
    body:'Simule a adição de qualquer ativo à sua carteira atual e veja o efeito no DY médio, score, risco setorial e performance histórica versus CDI — antes de tocar no dinheiro real.',
    locked:'Simulação completa disponível na plataforma',
    preview:() => (
      <div style={{padding:'16px 18px'}}>
        {[{l:'DY MÉDIO',v:'7.33%',c:'var(--green)'},{l:'SCORE MÉDIO',v:'75.1',c:'var(--green)'},{l:'DÍV/EBITDA',v:'0.61x',c:'var(--text)'},{l:'RISCO',v:'Médio',c:'var(--amber)'}].map(m=>(
          <div key={m.l} style={{display:'flex',justifyContent:'space-between',padding:'9px 0',borderBottom:'0.5px solid var(--border)'}}>
            <span style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)',letterSpacing:'0.06em'}}>{m.l}</span>
            <span style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:500,color:m.c}}>{m.v}</span>
          </div>
        ))}
        <div style={{marginTop:12,padding:'10px 14px',background:'var(--amber-bg)',border:'0.5px solid var(--amber-border)',borderRadius:'var(--r)'}}>
          <span style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--amber)',fontWeight:500}}>⚠ Atenção à concentração</span>
          <p style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-2)',marginTop:3}}>Setor Financeiro em 40.8% — acima do cap de 40%.</p>
        </div>
      </div>
    ),
  },
];

export default function FeatureVault() {
  const [active, setActive] = useState('barometro');
  const feat = VAULT.find(f=>f.id===active);
  const Preview = feat.preview;

  return (
    <section id="features" style={{padding:'80px 48px',background:'var(--bg)'}}>
      <div style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:600,letterSpacing:'0.12em',color:'var(--green)',marginBottom:12}}>O QUE ESTÁ DENTRO</div>
      <h2 style={{fontFamily:'var(--serif)',fontSize:'clamp(28px,3vw,42px)',fontWeight:700,lineHeight:1.1,color:'var(--text)',marginBottom:12}}>
        Quatro ferramentas que a maioria<br/>dos investidores nunca teve acesso.
      </h2>
      <p style={{fontFamily:'var(--sans)',fontSize:15,color:'var(--text-2)',lineHeight:1.7,maxWidth:520,marginBottom:48}}>
        Uma prévia de cada uma. O acesso completo é dentro da plataforma — por design.
      </p>

      <div style={{display:'grid',gridTemplateColumns:'180px 1fr',gap:32,alignItems:'start'}}>
        {/* Tabs */}
        <div style={{display:'flex',flexDirection:'column',gap:3}}>
          {VAULT.map(f=>(
            <button key={f.id} onClick={()=>setActive(f.id)} style={{
              fontFamily:'var(--sans)',fontSize:13,fontWeight:active===f.id?500:400,
              textAlign:'left',padding:'10px 14px',borderRadius:'var(--r)',
              border:active===f.id?'0.5px solid var(--green-border)':'0.5px solid transparent',
              background:active===f.id?'var(--green-bg)':'transparent',
              color:active===f.id?'var(--green)':'var(--text-2)',
              cursor:'pointer',transition:'all 0.15s',
              display:'flex',alignItems:'center',gap:9,
            }}>
              {active===f.id&&<span style={{width:2,height:14,background:'var(--green)',borderRadius:1,flexShrink:0}}/>}
              {f.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:32,alignItems:'start'}} key={active}>
          <div style={{animation:'up 0.45s var(--ease) both'}}>
            <div style={{fontFamily:'var(--sans)',fontSize:10,fontWeight:600,letterSpacing:'0.10em',color:'var(--green)',marginBottom:12}}>{feat.eyebrow}</div>
            <h3 style={{fontFamily:'var(--serif)',fontSize:26,fontWeight:700,lineHeight:1.18,color:'var(--text)',marginBottom:16}}>{feat.headline}</h3>
            <p style={{fontFamily:'var(--sans)',fontSize:14,color:'var(--text-2)',lineHeight:1.72,marginBottom:28}}>{feat.body}</p>
            <button style={{fontFamily:'var(--sans)',fontSize:13,fontWeight:500,color:'#fff',background:'var(--green)',border:'none',borderRadius:'var(--r)',padding:'10px 22px',transition:'opacity 0.15s'}}
              onMouseEnter={e=>e.currentTarget.style.opacity='0.82'}
              onMouseLeave={e=>e.currentTarget.style.opacity='1'}
            >Acessar {feat.label} →</button>
          </div>

          {/* Preview card */}
          <div style={{border:'0.5px solid var(--border-md)',borderRadius:'var(--r-lg)',background:'var(--surface)',overflow:'hidden',animation:'rise 0.4s var(--ease) both'}}>
            <div style={{padding:'11px 16px',borderBottom:'0.5px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <span style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:500,color:'var(--text)'}}>Prévia</span>
              <div style={{display:'flex',alignItems:'center',gap:5}}>
                <div style={{width:6,height:6,borderRadius:'50%',background:'var(--green)',animation:'dot 2s infinite'}}/>
                <span style={{fontFamily:'var(--sans)',fontSize:10,color:'var(--text-3)',letterSpacing:'0.07em'}}>AO VIVO</span>
              </div>
            </div>
            <Preview />
            <div style={{padding:'9px 16px',borderTop:'0.5px solid var(--border)',background:'var(--bg-warm)',display:'flex',alignItems:'center',gap:6}}>
              <span style={{fontSize:11}}>🔒</span>
              <span style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)'}}>{feat.locked}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
