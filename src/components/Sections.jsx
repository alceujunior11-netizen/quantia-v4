import React, { useState } from 'react';

/* ── PLANS ── */
const PLANS = [
  { name:'Essential', m:39, a:32, badge:null, featured:false, cta:'Iniciar grátis',
    f:['Ranking quantitativo básico','Score simplificado','1 carteira monitorada','Alertas básicos','Research mensal'] },
  { name:'Professional', m:119, a:99, badge:'Mais popular', featured:true, cta:'Iniciar grátis',
    f:['Carteira Inteligente IA','Rebalanceamento adaptativo','Explainability completa','Simulações de cenários','3 carteiras · Barômetro™'] },
  { name:'Black', m:319, a:265, badge:null, featured:false, cta:'Iniciar grátis',
    f:['Markowitz + Sharpe ótimo','Carteiras ilimitadas','Backtests 25 anos','IA Premium + automação','Research diário · API'] },
  { name:'Institutional', m:null, a:null, badge:null, featured:false, cta:'Falar com vendas',
    f:['Multiusuário · White label','APIs e webhooks','Gestão de clientes','SLA dedicado','Onboarding personalizado'] },
];

export function Plans() {
  const [annual, setAnnual] = useState(true);
  return (
    <section id="plans" style={{padding:'80px 48px',background:'var(--bg)'}}>
      <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:48,flexWrap:'wrap',gap:20}}>
        <div>
          <div style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:600,letterSpacing:'0.12em',color:'var(--green)',marginBottom:12}}>PLANOS</div>
          <h2 style={{fontFamily:'var(--serif)',fontSize:'clamp(28px,3vw,42px)',fontWeight:700,lineHeight:1.1,color:'var(--text)',marginBottom:10}}>Tecnologia institucional.<br/>Acesso direto.</h2>
          <p style={{fontFamily:'var(--sans)',fontSize:14,color:'var(--text-2)'}}>14 dias completos grátis. Sem cartão. Cancele quando quiser.</p>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:10,flexShrink:0}}>
          <span style={{fontFamily:'var(--sans)',fontSize:13,color:annual?'var(--text-3)':'var(--text)'}}>Mensal</span>
          <button onClick={()=>setAnnual(a=>!a)} style={{width:44,height:24,borderRadius:12,border:'none',background:annual?'var(--green)':'var(--border-md)',position:'relative',cursor:'pointer',transition:'background 0.2s'}}>
            <div style={{position:'absolute',top:3,left:annual?22:3,width:18,height:18,borderRadius:'50%',background:'#fff',transition:'left 0.2s'}}/>
          </button>
          <span style={{fontFamily:'var(--sans)',fontSize:13,color:annual?'var(--text)':'var(--text-3)'}}>Anual <span style={{color:'var(--green)',fontSize:11}}>−20%</span></span>
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12}}>
        {PLANS.map(plan=>{
          const price=plan.m?(annual?plan.a:plan.m):null;
          return(
            <div key={plan.name} style={{padding:'24px 22px',border:plan.featured?'1px solid var(--green-border)':'0.5px solid var(--border-md)',borderRadius:'var(--r-lg)',background:plan.featured?'var(--green-bg)':'var(--surface)',display:'flex',flexDirection:'column'}}>
              {plan.badge&&<div style={{alignSelf:'flex-start',marginBottom:10,fontFamily:'var(--sans)',fontSize:10,fontWeight:600,letterSpacing:'0.06em',color:'var(--green)',border:'0.5px solid var(--green-border)',background:'var(--green-bg)',borderRadius:4,padding:'3px 9px'}}>{plan.badge}</div>}
              <div style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:500,color:'var(--text-3)',letterSpacing:'0.08em',marginBottom:8}}>{plan.name.toUpperCase()}</div>
              {price?<><div style={{display:'flex',alignItems:'baseline',gap:3,marginBottom:4}}><span style={{fontFamily:'var(--serif)',fontSize:32,fontWeight:700,color:'var(--text)',lineHeight:1}}>R$ {price}</span></div><div style={{fontFamily:'var(--sans)',fontSize:12,color:'var(--text-3)',marginBottom:18}}>/mês · R$ {price*12}/ano</div></>:<><div style={{fontFamily:'var(--serif)',fontSize:26,fontWeight:700,color:'var(--text)',marginBottom:4}}>Sob consulta</div><div style={{fontFamily:'var(--sans)',fontSize:12,color:'var(--text-3)',marginBottom:18}}>family offices e RIAs</div></>}
              <div style={{height:'0.5px',background:'var(--border)',marginBottom:14}}/>
              <div style={{flex:1}}>{plan.f.map((f,i)=><div key={i} style={{display:'flex',gap:8,marginBottom:8,fontSize:12,fontFamily:'var(--sans)',color:'var(--text-2)',lineHeight:1.45}}><span style={{color:'var(--green)',flexShrink:0}}>✓</span>{f}</div>)}</div>
              <button style={{width:'100%',marginTop:16,padding:'10px',borderRadius:'var(--r)',border:plan.featured?'none':'0.5px solid var(--border-md)',background:plan.featured?'var(--green)':'transparent',color:plan.featured?'#fff':'var(--text-2)',fontFamily:'var(--sans)',fontSize:13,fontWeight:plan.featured?500:400,cursor:'pointer',transition:'opacity 0.15s'}}
                onMouseEnter={e=>e.currentTarget.style.opacity='0.8'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}
              >{plan.cta}</button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ── SOCIAL ── */
const T=[
  {i:'RC',name:'Rafael Camargo',role:'Sócio · Multi-family Office',aum:'R$ 380M sob gestão',m:'+27%',sub:'Sharpe',q:'A QuantIA substituiu três ferramentas. O explainability é o diferencial — consigo defender qualquer alocação no comitê.',c:'#20C997'},
  {i:'MT',name:'Mariana Tavares',role:'Investment Advisor · CFP®',aum:'R$ 92M em assessoria',m:'−42%',sub:'drawdown',q:'O rebalanceamento adaptativo capturou a inversão de regime antes da maioria dos meus pares.',c:'#E6A817'},
  {i:'HV',name:'Henrique Vasconcellos',role:'Investidor profissional',aum:'R$ 14M',m:'+34.7%',sub:'YTD',q:'Tenho terminal Bloomberg no escritório. Uso QuantIA todo dia. A engine é equivalente.',c:'#4B6CB7'},
];

export function Social() {
  return(
    <section id="social" style={{padding:'80px 48px',background:'var(--surface)'}}>
      <div style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:600,letterSpacing:'0.12em',color:'var(--amber)',marginBottom:12}}>QUEM JÁ USA</div>
      <h2 style={{fontFamily:'var(--serif)',fontSize:'clamp(26px,3vw,40px)',fontWeight:700,lineHeight:1.1,color:'var(--text)',marginBottom:10}}>Profissionais com responsabilidade fiduciária.</h2>
      <p style={{fontFamily:'var(--sans)',fontSize:15,color:'var(--text-2)',marginBottom:40,maxWidth:460}}>Advisors, family offices e gestoras que decidem com dados.</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}>
        {T.map(t=>(
          <div key={t.name} style={{border:'0.5px solid var(--border-md)',borderRadius:'var(--r-lg)',background:'var(--card)',padding:'24px'}}>
            <div style={{fontFamily:'var(--serif)',fontSize:36,fontWeight:700,color:t.c,lineHeight:1,marginBottom:3}}>{t.m}</div>
            <div style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)',letterSpacing:'0.04em',marginBottom:16}}>{t.sub}</div>
            <p style={{fontFamily:'var(--sans)',fontSize:13,color:'var(--text-2)',lineHeight:1.68,fontStyle:'italic',marginBottom:18}}>"{t.q}"</p>
            <div style={{borderTop:'0.5px solid var(--border)',paddingTop:16,display:'flex',alignItems:'center',gap:10}}>
              <div style={{width:34,height:34,borderRadius:'50%',background:`${t.c}16`,border:`0.5px solid ${t.c}38`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--sans)',fontSize:12,fontWeight:500,color:t.c}}>{t.i}</div>
              <div>
                <div style={{fontFamily:'var(--sans)',fontSize:13,fontWeight:500,color:'var(--text)'}}>{t.name}</div>
                <div style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)'}}>{t.role}</div>
                <div style={{fontFamily:'var(--sans)',fontSize:10,color:'var(--text-3)',letterSpacing:'0.04em',marginTop:1}}>{t.aum}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── FINAL CTA ── */
export function FinalCta() {
  return(
    <section id="cta" style={{padding:'96px 48px',textAlign:'center',background:'var(--bg)',borderTop:'0.5px solid var(--border)'}}>
      <div style={{fontFamily:'var(--sans)',fontSize:11,fontWeight:600,letterSpacing:'0.12em',color:'var(--green)',marginBottom:20}}>PRÓXIMO PASSO</div>
      <h2 style={{fontFamily:'var(--serif)',fontSize:'clamp(34px,4.5vw,56px)',fontWeight:700,lineHeight:1.06,color:'var(--text)',maxWidth:600,margin:'0 auto 20px'}}>
        Descubra o que está<br/><em style={{fontStyle:'italic',color:'var(--green)'}}>escondido</em> na sua carteira.
      </h2>
      <p style={{fontFamily:'var(--sans)',fontSize:16,color:'var(--text-2)',marginBottom:40,lineHeight:1.65}}>
        14 dias de acesso completo. Sem cartão.<br/>
        <span style={{fontSize:13,color:'var(--text-3)'}}>Cancele quando quiser. Seus dados ficam com você.</span>
      </p>
      <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap'}}>
        <button style={{fontFamily:'var(--sans)',fontSize:16,fontWeight:500,color:'#fff',background:'var(--text)',border:'none',borderRadius:'var(--r)',padding:'16px 36px',transition:'opacity 0.15s',letterSpacing:'0.01em'}}
          onMouseEnter={e=>e.currentTarget.style.opacity='0.76'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}
        >Começar — 14 dias grátis</button>
        <button style={{fontFamily:'var(--sans)',fontSize:16,color:'var(--text-2)',background:'transparent',border:'0.5px solid var(--border-md)',borderRadius:'var(--r)',padding:'16px 30px',cursor:'pointer',transition:'all 0.15s'}}
          onMouseEnter={e=>{e.currentTarget.style.background='var(--border)';e.currentTarget.style.color='var(--text)';}} onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--text-2)';}}
        >Solicitar demonstração →</button>
      </div>
    </section>
  );
}

/* ── FOOTER ── */
const FCOLS=[
  {t:'PLATAFORMA',l:['Carteira Inteligente IA','Barômetro™','Monitor de Mercado','Ranking de Ativos','Simulações']},
  {t:'RECURSOS',l:['Explainability IA','Backtests','APIs','Integrações','Open Finance']},
  {t:'RESEARCH',l:['Relatórios diários','Insights de regime','Cobertura setorial','Macro tracker']},
  {t:'EMPRESA',l:['Sobre','Carreiras','Imprensa','Contato']},
  {t:'LEGAL',l:['Termos de uso','Privacidade','Disclaimer','LGPD','CVM']},
];

export function Footer() {
  return(
    <footer id="footer" style={{padding:'56px 48px 28px',borderTop:'0.5px solid var(--border)',background:'var(--surface)'}}>
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr 1fr',gap:24,marginBottom:48}}>
        <div>
          <div style={{marginBottom:12}}>
            <span style={{fontFamily:'var(--serif)',fontWeight:700,fontSize:20,color:'var(--text)',letterSpacing:'-0.02em'}}>Quant</span>
            <span style={{fontFamily:'var(--serif)',fontWeight:700,fontSize:20,color:'var(--green)',letterSpacing:'-0.02em'}}>IA</span>
            <span style={{fontFamily:'var(--sans)',fontWeight:300,fontSize:10,color:'var(--text-3)',letterSpacing:'0.22em',marginLeft:7,textTransform:'uppercase'}}>Capital</span>
          </div>
          <p style={{fontFamily:'var(--sans)',fontSize:12,color:'var(--text-3)',lineHeight:1.65,maxWidth:200,marginBottom:20}}>Plataforma institucional de inteligência quantitativa para investidores, advisors e gestoras.</p>
          <div style={{display:'flex',gap:8}}>
            {['Li','X','▶','<>'].map(s=>(
              <a key={s} href="#" style={{width:28,height:28,border:'0.5px solid var(--border-md)',borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--mono)',fontSize:10,color:'var(--text-3)',transition:'color 0.15s,border-color 0.15s'}}
                onMouseEnter={e=>{e.currentTarget.style.color='var(--text)';e.currentTarget.style.borderColor='var(--border-md)'}}
                onMouseLeave={e=>{e.currentTarget.style.color='var(--text-3)';e.currentTarget.style.borderColor='var(--border-md)'}}
              >{s}</a>
            ))}
          </div>
        </div>
        {FCOLS.map(col=>(
          <div key={col.t}>
            <div style={{fontFamily:'var(--sans)',fontSize:10,fontWeight:600,letterSpacing:'0.10em',color:'var(--text-3)',marginBottom:14}}>{col.t}</div>
            {col.l.map(l=>(
              <a key={l} href="#" style={{display:'block',fontFamily:'var(--sans)',fontSize:12,color:'var(--text-3)',marginBottom:8,transition:'color 0.15s'}}
                onMouseEnter={e=>e.currentTarget.style.color='var(--text)'} onMouseLeave={e=>e.currentTarget.style.color='var(--text-3)'}
              >{l}</a>
            ))}
          </div>
        ))}
      </div>
      <div style={{borderTop:'0.5px solid var(--border)',paddingTop:20,display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:16}}>
        <div style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)',letterSpacing:'0.03em'}}>© 2026 QUANTIA CAPITAL · CNPJ 00.000.000/0001-00</div>
        <p style={{fontFamily:'var(--sans)',fontSize:11,color:'var(--text-3)',maxWidth:440,textAlign:'right',lineHeight:1.55}}>Plataforma de tecnologia para análise quantitativa. Não constitui recomendação personalizada de investimento nos termos da regulação CVM. Rentabilidade passada não garante resultados futuros.</p>
      </div>
    </footer>
  );
}
