'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { href: '#home', label: 'HOME' },
  { href: '#about', label: 'ABOUT' },
  { href: '#fighters', label: 'FIGHTERS' },
  { href: '#schedule', label: 'SCHEDULE' },
  { href: '#gallery', label: 'GALLERY' },
  { href: '#membership', label: 'MEMBERSHIP' },
  { href: '#contact', label: 'CONTACT' },
];

function SpeedLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      {/* Spartan Helmet SVG */}
      <svg width="38" height="42" viewBox="0 0 38 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Crest */}
        <rect x="16" y="0" width="6" height="8" rx="1" fill="#FF0033"/>
        <polygon points="14,8 19,1 24,8" fill="#FF0033"/>
        {/* Dome */}
        <path d="M6 16 Q6 6 19 6 Q32 6 32 16 L32 20 L6 20 Z" fill="#FF0033"/>
        {/* Visor bar */}
        <rect x="6" y="20" width="26" height="7" fill="#050505"/>
        <rect x="8" y="21" width="22" height="5" fill="#FF0033" opacity="0.15"/>
        {/* Eye slit */}
        <line x1="8" y1="23.5" x2="30" y2="23.5" stroke="#FF0033" stroke-width="1.5" opacity="0.6"/>
        {/* Nose guard */}
        <rect x="17" y="20" width="4" height="14" fill="#FF0033"/>
        {/* Cheek guards */}
        <path d="M6 27 L6 34 Q6 38 10 39 L14 40 L14 27 Z" fill="#FF0033"/>
        <path d="M32 27 L32 34 Q32 38 28 39 L24 40 L24 27 Z" fill="#FF0033"/>
        {/* Chin */}
        <path d="M14 40 L19 42 L24 40 L24 38 L19 40 L14 38 Z" fill="#FF0033"/>
        {/* White highlight */}
        <path d="M10 8 Q19 5 28 8 L27 12 Q19 9 11 12 Z" fill="white" opacity="0.15"/>
        {/* Side lines */}
        <line x1="9" y1="27" x2="9" y2="36" stroke="white" stroke-width="0.8" opacity="0.2"/>
        <line x1="29" y1="27" x2="29" y2="36" stroke="white" stroke-width="0.8" opacity="0.2"/>
      </svg>
      <div style={{ lineHeight: 1.1 }}>
        <div style={{
          fontFamily: 'Bebas Neue, Impact, sans-serif',
          fontSize: '20px', letterSpacing: '5px', color: 'white',
        }}>HADES</div>
        <div style={{
          fontFamily: 'Bebas Neue, Impact, sans-serif',
          fontSize: '12px', letterSpacing: '7px', color: '#FF0033',
        }}>MMA</div>
      </div>
    </div>
  );
}

export function Navbar({ onJoinClick }: { onJoinClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ['home', 'about', 'fighters', 'schedule', 'gallery', 'membership', 'contact'];
      for (const s of [...sections].reverse()) {
        const el = document.getElementById(s);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(s);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      style={{
        position: 'fixed',
        top: '40px',
        left: 0, right: 0,
        zIndex: 90,
        background: scrolled
          ? 'rgba(5,5,5,0.92)'
          : 'rgba(5,5,5,0.6)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled
          ? '1px solid rgba(255,0,51,0.15)'
          : '1px solid rgba(255,255,255,0.04)',
        transition: 'all 0.4s ease',
      }}
    >
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 48px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        height: '72px',
      }}>
        {/* Logo */}
        <Link href="#home" style={{ textDecoration: 'none' }}>
          <SpeedLogo />
        </Link>

        {/* Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {navLinks.map(link => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  position: 'relative',
                  fontSize: '10px', fontWeight: 700,
                  letterSpacing: '3px',
                  color: isActive ? '#FF0033' : 'rgba(255,255,255,0.6)',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                  textShadow: isActive
                    ? '0 0 12px rgba(255,0,51,0.8), 0 0 24px rgba(255,0,51,0.4)'
                    : 'none',
                  padding: '4px 0',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#FF0033';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.6)';
                  }
                }}
              >
                {link.label}
                {/* Underline animation */}
                <span style={{
                  position: 'absolute', bottom: '-2px', left: 0,
                  height: '1px',
                  width: isActive ? '100%' : '0%',
                  background: '#FF0033',
                  transition: 'width 0.3s ease',
                  boxShadow: '0 0 6px rgba(255,0,51,0.6)',
                }} />
              </Link>
            );
          })}

          {/* JOIN NOW Button */}
          <motion.button
            onClick={onJoinClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              padding: '9px 22px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #FF0033, #cc0000)',
              boxShadow: '0 0 16px rgba(255,0,51,0.3)',
              color: 'white', fontSize: '10px',
              fontWeight: 700, letterSpacing: '3px',
              border: 'none', cursor: 'pointer',
              transition: 'box-shadow 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 28px rgba(255,0,51,0.6)'}
            onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 16px rgba(255,0,51,0.3)'}
          >
            JOIN NOW
          </motion.button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none',
            background: 'none', border: 'none',
            color: 'white', cursor: 'pointer', padding: '8px',
          }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'rgba(5,5,5,0.97)',
              backdropFilter: 'blur(20px)',
              borderTop: '1px solid rgba(255,0,51,0.1)',
              padding: '20px 32px',
            }}
          >
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'block', padding: '12px 0',
                  fontSize: '12px', fontWeight: 700,
                  letterSpacing: '3px', color: 'rgba(255,255,255,0.7)',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}>
                {link.label}
              </Link>
            ))}
            <button onClick={() => { onJoinClick(); setMobileOpen(false); }}
              style={{
                width: '100%', marginTop: '16px', padding: '13px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #FF0033, #cc0000)',
                color: 'white', fontSize: '11px', fontWeight: 700,
                letterSpacing: '3px', border: 'none', cursor: 'pointer',
              }}>
              JOIN NOW
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
