import React, { createContext, useContext, useState, useEffect } from 'react';
import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import Ticker       from './components/Ticker';
import Manifesto    from './components/Manifesto';
import AlphaProof   from './components/AlphaProof';
import Problems     from './components/Problems';
import FeatureVault from './components/FeatureVault';
import Simulator    from './components/Simulator';
import { Plans }    from './components/Sections';
import { Social }   from './components/Sections';
import { FinalCta } from './components/Sections';
import { Footer }   from './components/Sections';

export const Ctx = createContext({ theme:'light', toggle:()=>{} });
export const useTheme = () => useContext(Ctx);

const HR = () => <div style={{ height:'0.5px', background:'var(--border)', margin:'0 48px' }} />;

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('qia-theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('qia-theme', theme);
  }, [theme]);

  return (
    <Ctx.Provider value={{ theme, toggle: () => setTheme(t => t==='light'?'dark':'light') }}>
      <div style={{ background:'var(--bg)' }}>
        <Navbar />
        <Hero />
        <Ticker />
        <Manifesto />
        <HR />
        <AlphaProof />
        <HR />
        <Problems />
        <HR />
        <FeatureVault />
        <HR />
        <Simulator />
        <HR />
        <Plans />
        <HR />
        <Social />
        <FinalCta />
        <Footer />
      </div>
    </Ctx.Provider>
  );
}
