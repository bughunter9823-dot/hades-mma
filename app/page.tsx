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
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      height: '40px',
      background: 'rgba(5,5,5,0.85)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,0,51,0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '24px',
      padding: '0 32px',
    }}>
      {/* Live indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
        <div style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: '#FF0033',
          boxShadow: '0 0 8px #FF0033',
          animation: 'livePulse 1.5s ease-in-out infinite',
        }} />
        <span style={{
          color: '#FF0033', fontSize: '9px',
          fontWeight: 700, letterSpacing: '3px',
          whiteSpace: 'nowrap',
        }}>
          NEXT FIGHT NIGHT
        </span>
      </div>

      {/* Divider */}
      <div style={{ width: '1px', height: '16px', background: 'rgba(255,0,51,0.2)' }} />

      {/* Single Timer */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
        {[
          { v: pad(time.d), l: 'DAYS' },
          { v: pad(time.h), l: 'HRS' },
          { v: pad(time.m), l: 'MIN' },
          { v: pad(time.s), l: 'SEC' },
        ].map(({ v, l }, i) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '38px' }}>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={v}
                  initial={{ y: -6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 6, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    fontFamily: 'Bebas Neue, Impact, sans-serif',
                    fontSize: '16px', color: 'white',
                    lineHeight: 1, display: 'block',
                  }}
                >
                  {v}
                </motion.span>
              </AnimatePresence>
              <span style={{
                fontSize: '6px', color: '#6b7280',
                letterSpacing: '1px', marginTop: '1px',
              }}>
                {l}
              </span>
            </div>
            {i < 3 && (
              <span style={{
                color: '#FF0033', fontSize: '14px',
                fontWeight: 700, marginBottom: '8px',
                opacity: 0.7, padding: '0 2px',
              }}>:</span>
            )}
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ width: '1px', height: '16px', background: 'rgba(255,0,51,0.2)' }} />

      {/* CTA */}
      <a href="#schedule" style={{
        background: 'linear-gradient(135deg, #FF0033, #cc0000)',
        padding: '4px 14px', borderRadius: '4px',
        color: 'white', fontSize: '8px', fontWeight: 700,
        letterSpacing: '2px', textDecoration: 'none',
        boxShadow: '0 0 12px rgba(255,0,51,0.3)',
        flexShrink: 0, whiteSpace: 'nowrap',
        transition: 'box-shadow 0.3s',
      }}
        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 20px rgba(255,0,51,0.6)'}
        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 12px rgba(255,0,51,0.3)'}
      >
        GET TICKETS
      </a>
    </div>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <LoadingScreen />
      {/* SIRF EK COUNTDOWN — yahan */}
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
