'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { StatsSection } from '@/components/StatsSection';
import { AboutSection } from '@/components/AboutSection';
import { DisciplinesSection } from '@/components/DisciplinesSection';
import { FightersSection } from '@/components/FightersSection';
import { ScheduleSection } from '@/components/ScheduleSection';
import { GallerySection } from '@/components/GallerySection';
import { PricingSection } from '@/components/PricingSection';
import { LocationSection } from '@/components/LocationSection';
import { Footer } from '@/components/Footer';
import { JoinModal } from '@/components/JoinModal';

function CountdownBanner() {
  const target = new Date('2025-08-15T19:00:00').getTime();
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: '40px',
      background: 'rgba(5,5,5,0.92)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,0,51,0.2)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', gap: '16px',
      padding: '0 16px',
      overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
        <div style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: '#FF0033', boxShadow: '0 0 6px #FF0033',
          animation: 'livePulse 1.5s ease-in-out infinite',
          flexShrink: 0,
        }} />
        <span style={{
          color: '#FF0033', fontSize: '9px', fontWeight: 700,
          letterSpacing: '2px', whiteSpace: 'nowrap',
        }}>NEXT FIGHT NIGHT</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
        {[
          { v: pad(time.d), l: 'D' },
          { v: pad(time.h), l: 'H' },
          { v: pad(time.m), l: 'M' },
          { v: pad(time.s), l: 'S' },
        ].map(({ v, l }, i) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
            <div style={{ textAlign: 'center', minWidth: '28px' }}>
              <AnimatePresence mode="popLayout">
                <motion.span key={v}
                  initial={{ y: -6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 6, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    fontFamily: 'Bebas Neue, Impact, sans-serif',
                    fontSize: '15px', color: 'white', lineHeight: 1, display: 'block',
                  }}>
                  {v}
                </motion.span>
              </AnimatePresence>
              <span style={{ fontSize: '6px', color: '#6b7280', letterSpacing: '1px' }}>{l}</span>
            </div>
            {i < 3 && <span style={{ color: '#FF0033', fontSize: '12px', fontWeight: 700, marginBottom: '8px', opacity: 0.7 }}>:</span>}
          </div>
        ))}
      </div>

      <a href="#schedule" style={{
        background: 'linear-gradient(135deg, #FF0033, #cc0000)',
        padding: '4px 10px', borderRadius: '4px',
        color: 'white', fontSize: '8px', fontWeight: 700,
        letterSpacing: '1px', textDecoration: 'none',
        flexShrink: 0, whiteSpace: 'nowrap',
      }}>
        TICKETS
      </a>
    </div>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <LoadingScreen />
      <CountdownBanner />
      <main style={{ background: '#050505', minHeight: '100vh', paddingTop: '40px' }}>
        <Navbar onJoinClick={() => setModalOpen(true)} />
        <HeroSection onJoinClick={() => setModalOpen(true)} />
        <StatsSection />
        <div className="section-divider" />
        <AboutSection />
        <div className="section-divider" />
        <DisciplinesSection />
        <div className="section-divider" />
        <FightersSection />
        <div className="section-divider" />
        <ScheduleSection />
        <div className="section-divider" />
        <GallerySection />
        <div className="section-divider" />
        <PricingSection />
        <div className="section-divider" />
        <LocationSection />
        <Footer />
        <JoinModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      </main>
    </>
  );
}
