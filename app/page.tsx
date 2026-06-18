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

/* ── Countdown Banner ─────────────────────────────────── */
function CountdownBanner() {
  const TARGET = new Date('2025-08-15T19:00:00').getTime();
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, TARGET - Date.now());
      setT({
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

  const units = [
    { v: pad(t.d), l: 'DAYS' },
    { v: pad(t.h), l: 'HRS' },
    { v: pad(t.m), l: 'MIN' },
    { v: pad(t.s), l: 'SEC' },
  ];

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(5,5,5,0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,0,51,0.2)',
      height: '44px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 'clamp(8px, 2vw, 20px)',
      padding: '0 clamp(8px, 3vw, 24px)',
      overflow: 'hidden',
    }}>
      {/* Live dot + label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
        <div style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: '#FF0033', flexShrink: 0,
          animation: 'livePulse 1.5s ease-in-out infinite',
        }} />
        <span style={{
          color: '#FF0033',
          fontSize: 'clamp(7px, 1.5vw, 10px)',
          fontWeight: 700,
          letterSpacing: 'clamp(1px, 0.3vw, 3px)',
          whiteSpace: 'nowrap',
        }}>
          FIGHT NIGHT
        </span>
      </div>

      {/* Divider */}
      <div style={{ width: '1px', height: '16px', background: 'rgba(255,0,51,0.25)', flexShrink: 0 }} />

      {/* Timer — properly aligned */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
        flexShrink: 0,
      }}>
        {units.map(({ v, l }, i) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center' }}>
            {/* Digit block */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: 'clamp(28px, 5vw, 40px)',
            }}>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={v}
                  initial={{ y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    fontFamily: 'Bebas Neue, Impact, sans-serif',
                    fontSize: 'clamp(14px, 2.5vw, 20px)',
                    color: 'white',
                    lineHeight: 1,
                    display: 'block',
                    textAlign: 'center',
                  }}
                >
                  {v}
                </motion.span>
              </AnimatePresence>
              <span style={{
                fontSize: 'clamp(5px, 1vw, 7px)',
                color: '#6b7280',
                letterSpacing: '0.5px',
                marginTop: '1px',
                textAlign: 'center',
                display: 'block',
              }}>
                {l}
              </span>
            </div>

            {/* Colon separator — vertically centered with digit */}
            {i < 3 && (
              <span style={{
                color: '#FF0033',
                fontSize: 'clamp(12px, 2vw, 18px)',
                fontWeight: 700,
                lineHeight: 1,
                padding: '0 clamp(1px, 0.3vw, 3px)',
                marginBottom: '8px',
                display: 'inline-block',
                flexShrink: 0,
              }}>:</span>
            )}
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ width: '1px', height: '16px', background: 'rgba(255,0,51,0.25)', flexShrink: 0 }} />

      {/* CTA */}
      <a href="#schedule" style={{
        background: 'linear-gradient(135deg, #FF0033, #cc0000)',
        padding: 'clamp(3px, 0.5vw, 5px) clamp(8px, 1.5vw, 14px)',
        borderRadius: '5px',
        color: 'white',
        fontSize: 'clamp(7px, 1.2vw, 9px)',
        fontWeight: 700,
        letterSpacing: 'clamp(1px, 0.2vw, 2px)',
        textDecoration: 'none',
        flexShrink: 0,
        whiteSpace: 'nowrap',
        minHeight: '24px',
        display: 'flex',
        alignItems: 'center',
      }}>
        TICKETS
      </a>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────── */
export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <LoadingScreen />
      <CountdownBanner />
      <main style={{ background: '#050505', minHeight: '100vh', paddingTop: '44px' }}>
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
