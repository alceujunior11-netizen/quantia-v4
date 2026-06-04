import React, { useState, useEffect } from 'react';
import { useTheme } from '../App';

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [up, setUp] = useState(false);

  useEffect(() => {
    const fn = () => setUp(window.scrollY > 8);
    window.addEventListener('scroll', fn, { passive:true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const link = { fontFamily:'var(--sans)', fontSize:13, color:'var(--text-2)', cursor:'pointer', transition:'color 0.15s', background:'none', border:'none', padding:0 };

  const targets = { Plataforma: 'features', Monitor: 'ticker', Ranking: 'alpha', Planos: 'plans', Segurança: 'footer' };

  return (
    <nav style={{
      position:'sticky', top:0, zIndex:300,
      display:'flex', alignItems:'center', justifyContent:'space-between',
      height:56, padding:'0 48px',
      background:'var(--nav-bg)',
      backdropFilter:'blur(18px)', WebkitBackdropFilter:'blur(18px)',
      borderBottom: up ? '0.5px solid var(--border)' : '0.5px solid transparent',
      transition:'border-color 0.3s',
    }}>
      {/* Logo */}
      <a href="#" style={{ display:'flex', alignItems:'baseline', gap:1, userSelect:'none' }} onClick={e=>{e.preventDefault();document.getElementById('hero')?.scrollIntoView({behavior:'smooth'})}}>
        <span style={{ fontFamily:'var(--serif)', fontWeight:700, fontSize:21, color:'var(--text)', letterSpacing:'-0.02em', lineHeight:1 }}>Quant</span>
        <span style={{ fontFamily:'var(--serif)', fontWeight:700, fontSize:21, color:'var(--green)', letterSpacing:'-0.02em', lineHeight:1 }}>IA</span>
        <span style={{ fontFamily:'var(--sans)', fontWeight:300, fontSize:10, color:'var(--text-3)', letterSpacing:'0.22em', marginLeft:7, lineHeight:1, textTransform:'uppercase' }}>Capital</span>
      </a>

      {/* Links */}
      <div style={{ display:'flex', gap:36 }}>
        {['Plataforma','Monitor','Ranking','Planos','Segurança'].map(l => (
          <button key={l} style={link}
            onClick={()=>{const id=targets[l]; if(id){document.getElementById(id)?.scrollIntoView({behavior:'smooth'})}}}
            onMouseEnter={e => e.currentTarget.style.color='var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color='var(--text-2)'}
          >{l}</button>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        {/* CVM badge */}
        <span style={{ fontFamily:'var(--sans)', fontSize:10, fontWeight:500, letterSpacing:'0.08em', color:'var(--text-3)', border:'0.5px solid var(--border-md)', borderRadius:4, padding:'3px 8px' }}>CVM</span>

        {/* theme */}
        <button onClick={toggle} style={{ width:34, height:34, borderRadius:8, border:'0.5px solid var(--border-md)', background:'transparent', color:'var(--text-2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:15, transition:'background 0.15s' }}
          onMouseEnter={e=>e.currentTarget.style.background='var(--border)'}
          onMouseLeave={e=>e.currentTarget.style.background='transparent'}
        >{theme==='dark' ? '☀' : '☽'}</button>

        <button style={{ fontFamily:'var(--sans)', fontSize:13, color:'var(--text-2)', border:'0.5px solid var(--border-md)', borderRadius:8, padding:'7px 16px', background:'transparent', transition:'all 0.15s' }}
          onMouseEnter={e=>{e.currentTarget.style.background='var(--border)';e.currentTarget.style.color='var(--text)';}}
          onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--text-2)';}}
        >Entrar</button>

        <button style={{ fontFamily:'var(--sans)', fontSize:13, fontWeight:500, color:'#fff', background:'var(--text)', border:'none', borderRadius:8, padding:'8px 20px', transition:'opacity 0.15s' }}
          onMouseEnter={e=>e.currentTarget.style.opacity='0.78'}
          onMouseLeave={e=>e.currentTarget.style.opacity='1'}
        >Começar grátis</button>
      </div>
    </nav>
  );
}
