'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '#home', label: 'HOME' },
  { href: '#about', label: 'ABOUT' },
  { href: '#fighters', label: 'FIGHTERS' },
  { href: '#schedule', label: 'SCHEDULE' },
  { href: '#gallery', label: 'GALLERY' },
  { href: '#membership', label: 'MEMBERSHIP' },
  { href: '#contact', label: 'CONTACT' },
];

function Logo() {
  return (
    <Link href="#home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
      <svg width="32" height="36" viewBox="0 0 38 42" fill="none">
        <rect x="16" y="0" width="6" height="8" rx="1" fill="#FF0033"/>
        <polygon points="14,8 19,1 24,8" fill="#FF0033"/>
        <path d="M6 16 Q6 6 19 6 Q32 6 32 16 L32 20 L6 20 Z" fill="#FF0033"/>
        <rect x="6" y="20" width="26" height="7" fill="#050505"/>
        <line x1="8" y1="23.5" x2="30" y2="23.5" stroke="#FF0033" strokeWidth="1.5" opacity="0.5"/>
        <rect x="17" y="20" width="4" height="14" fill="#FF0033"/>
        <path d="M6 27 L6 34 Q6 38 10 39 L14 40 L14 27 Z" fill="#FF0033"/>
        <path d="M32 27 L32 34 Q32 38 28 39 L24 40 L24 27 Z" fill="#FF0033"/>
        <path d="M14 40 L19 42 L24 40 L24 38 L19 40 L14 38 Z" fill="#FF0033"/>
      </svg>
      <div style={{ lineHeight: 1.1 }}>
        <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(14px, 2.5vw, 20px)', letterSpacing: '4px', color: 'white' }}>HADES</div>
        <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(9px, 1.5vw, 12px)', letterSpacing: '5px', color: '#FF0033' }}>MMA</div>
      </div>
    </Link>
  );
}

export function Navbar({ onJoinClick }: { onJoinClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 900);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map(l => l.href.replace('#', ''));
      for (const s of [...sections].reverse()) {
        const el = document.getElementById(s);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(s); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => { if (!isMobile) setMobileOpen(false); }, [isMobile]);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{
          position: 'fixed',
          top: '44px',
          left: 0, right: 0,
          zIndex: 90,
          background: scrolled ? 'rgba(5,5,5,0.97)' : 'rgba(5,5,5,0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,0,51,0.1)',
          transition: 'background 0.4s ease',
        }}
      >
        <div style={{
          width: 'min(100% - 2rem, 1400px)',
          marginInline: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 'clamp(56px, 8vw, 72px)',
          gap: '16px',
        }}>
          <Logo />

          {/* Desktop Nav */}
          {!isMobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(12px, 2vw, 28px)', flexShrink: 0 }}>
              {NAV_LINKS.map(link => {
                const isActive = active === link.href.replace('#', '');
                return (
                  <Link key={link.href} href={link.href}
                    style={{
                      position: 'relative',
                      fontSize: 'clamp(9px, 1.2vw, 11px)',
                      fontWeight: 700,
                      letterSpacing: 'clamp(1px, 0.3vw, 3px)',
                      color: isActive ? '#FF0033' : 'rgba(255,255,255,0.6)',
                      textDecoration: 'none',
                      transition: 'color 0.3s',
                      textShadow: isActive ? '0 0 10px rgba(255,0,51,0.7)' : 'none',
                      padding: '4px 0',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = '#FF0033'; }}
                    onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.6)'; }}
                  >
                    {link.label}
                    <span style={{
                      position: 'absolute', bottom: '-2px', left: 0,
                      height: '1px', width: isActive ? '100%' : '0%',
                      background: '#FF0033', transition: 'width 0.3s',
                    }} />
                  </Link>
                );
              })}
              <button onClick={onJoinClick}
                style={{
                  padding: 'clamp(7px, 1vw, 10px) clamp(14px, 2vw, 22px)',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #FF0033, #cc0000)',
                  boxShadow: '0 0 14px rgba(255,0,51,0.3)',
                  color: 'white',
                  fontSize: 'clamp(9px, 1.2vw, 11px)',
                  fontWeight: 700,
                  letterSpacing: '2px',
                  border: 'none',
                  cursor: 'pointer',
                  minHeight: '44px',
                  whiteSpace: 'nowrap',
                  transition: 'box-shadow 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 24px rgba(255,0,51,0.6)'}
                onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 14px rgba(255,0,51,0.3)'}
              >
                JOIN NOW
              </button>
            </div>
          )}

          {/* Mobile Hamburger */}
          {isMobile && (
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              style={{
                width: '44px', height: '44px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(255,0,51,0.1)',
                border: '1px solid rgba(255,0,51,0.3)',
                borderRadius: '8px',
                color: 'white',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && isMobile && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: 'fixed', inset: 0, zIndex: 88,
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(4px)',
              }}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                position: 'fixed',
                top: 0, right: 0, bottom: 0,
                width: 'min(280px, 85vw)',
                zIndex: 89,
                background: 'rgba(5,5,5,0.98)',
                backdropFilter: 'blur(20px)',
                borderLeft: '1px solid rgba(255,0,51,0.15)',
                display: 'flex',
                flexDirection: 'column',
                padding: '80px 24px 32px',
                gap: '4px',
                overflowY: 'auto',
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setMobileOpen(false)}
                style={{
                  position: 'absolute', top: '16px', right: '16px',
                  width: '40px', height: '40px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(255,0,51,0.1)',
                  border: '1px solid rgba(255,0,51,0.2)',
                  borderRadius: '8px', color: 'white', cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>

              {/* Logo in drawer */}
              <div style={{ marginBottom: '24px' }}>
                <Logo />
              </div>

              {/* Links */}
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '14px 16px',
                      fontSize: '14px',
                      fontWeight: 700,
                      letterSpacing: '3px',
                      color: active === link.href.replace('#', '') ? '#FF0033' : 'rgba(255,255,255,0.75)',
                      textDecoration: 'none',
                      borderRadius: '10px',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                      transition: 'all 0.2s',
                      minHeight: '44px',
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Join button */}
              <button
                onClick={() => { onJoinClick(); setMobileOpen(false); }}
                style={{
                  marginTop: '16px',
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #FF0033, #cc0000)',
                  color: 'white',
                  fontSize: '13px',
                  fontWeight: 700,
                  letterSpacing: '3px',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 0 20px rgba(255,0,51,0.3)',
                  minHeight: '52px',
                }}
              >
                JOIN NOW
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
