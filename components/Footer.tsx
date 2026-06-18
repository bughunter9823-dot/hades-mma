'use client';
import { Flame } from 'lucide-react';
import Link from 'next/link';
import { FaInstagram, FaYoutube, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const socials = [
  { icon: FaInstagram, href: 'https://instagram.com/hades_mma', hoverBg: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)', color: '#E1306C', label: 'Instagram' },
  { icon: FaYoutube, href: 'https://youtube.com', hoverBg: '#FF0000', color: '#FF0000', label: 'YouTube' },
  { icon: FaFacebook, href: 'https://facebook.com', hoverBg: '#1877F2', color: '#1877F2', label: 'Facebook' },
  { icon: FaWhatsapp, href: 'https://wa.me/919999999999', hoverBg: '#25D366', color: '#25D366', label: 'WhatsApp' },
];

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,0,51,0.1)', padding: 'clamp(40px, 6vw, 64px) clamp(16px, 4vw, 48px) 24px', background: '#050505' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '32px', marginBottom: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'linear-gradient(135deg, #FF0033, #990000)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Flame size={18} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '18px', letterSpacing: '3px', color: 'white' }}>HADES</div>
                <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '11px', letterSpacing: '5px', color: '#FF0033' }}>MMA</div>
              </div>
            </div>
            <p style={{ color: '#6b7280', fontSize: '13px', lineHeight: 1.7, marginBottom: '20px' }}>
              Nagpur&apos;s No.1 MMA Promotion. Forging champions since 2014.
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {socials.map(({ icon: Icon, href, hoverBg, color, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label}
                  style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${color}15`, border: `1px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', color, transition: 'all 0.3s' }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = hoverBg; el.style.borderColor = 'transparent'; el.style.transform = 'scale(1.15) translateY(-2px)'; el.style.boxShadow = `0 0 16px ${color}60`; el.style.color = 'white'; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = `${color}15`; el.style.borderColor = `${color}40`; el.style.transform = 'scale(1)'; el.style.boxShadow = 'none'; el.style.color = color; }}>
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '18px', color: 'white', letterSpacing: '2px', marginBottom: '16px' }}>QUICK LINKS</h4>
            {['Home', 'About', 'Fighters', 'Schedule', 'Gallery', 'Membership', 'Contact'].map(l => (
              <Link key={l} href={`#${l.toLowerCase()}`}
                style={{ display: 'block', color: '#6b7280', fontSize: '13px', marginBottom: '8px', textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#FF0033'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#6b7280'; }}>
                {l}
              </Link>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '18px', color: 'white', letterSpacing: '2px', marginBottom: '16px' }}>CONTACT</h4>
            <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>Nagpur, Maharashtra</p>
            <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>India - 440001</p>
            <p style={{ color: '#FF0033', fontSize: '13px', marginBottom: '8px' }}>+91 99999 99999</p>
            <a href="https://instagram.com/hades_mma" target="_blank" rel="noopener noreferrer" style={{ color: '#E1306C', fontSize: '13px', textDecoration: 'none' }}>@hades_mma</a>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <p style={{ color: '#4b5563', fontSize: '11px', letterSpacing: '2px' }}>© 2025 HADES MMA. ALL RIGHTS RESERVED.</p>
          <p style={{ color: '#4b5563', fontSize: '11px' }}>Designed for Nagpur&apos;s finest fighters.</p>
        </div>
      </div>
    </footer>
  );
}
