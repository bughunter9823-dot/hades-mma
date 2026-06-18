'use client';
import { Flame } from 'lucide-react';
import Link from 'next/link';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#030303"/>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

const socials = [
  {
    icon: InstagramIcon,
    href: 'https://instagram.com/hades_mma',
    hoverColor: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
    defaultColor: '#E1306C',
    label: 'Instagram',
  },
  {
    icon: YoutubeIcon,
    href: 'https://youtube.com',
    hoverColor: '#FF0000',
    defaultColor: '#FF0000',
    label: 'YouTube',
  },
  {
    icon: FacebookIcon,
    href: 'https://facebook.com',
    hoverColor: '#1877F2',
    defaultColor: '#1877F2',
    label: 'Facebook',
  },
];

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,0,51,0.1)', padding: '64px 24px 32px', background: '#030303' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '48px', marginBottom: '48px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #FF0033, #990000)', boxShadow: '0 0 15px rgba(255,0,51,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Flame size={20} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '22px', letterSpacing: '4px', color: 'white' }}>HADES</div>
                <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '13px', letterSpacing: '6px', color: '#FF0033' }}>MMA</div>
              </div>
            </div>
            <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: 1.7, maxWidth: '280px', marginBottom: '24px' }}>
              Nagpur's No.1 MMA Promotion. Forging champions since 2014. Train. Fight. Dominate.
            </p>

            {/* Real Social Icons */}
            <div style={{ display: 'flex', gap: '12px' }}>
              {socials.map(({ icon: Icon, href, hoverColor, defaultColor, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  title={label}
                  style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${defaultColor}15`, border: `1px solid ${defaultColor}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', color: defaultColor, transition: 'all 0.3s', position: 'relative' }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = typeof hoverColor === 'string' && hoverColor.startsWith('linear') ? hoverColor : `${hoverColor}30`;
                    el.style.borderColor = defaultColor;
                    el.style.transform = 'scale(1.15) translateY(-2px)';
                    el.style.boxShadow = `0 0 20px ${defaultColor}60`;
                    el.style.color = 'white';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = `${defaultColor}15`;
                    el.style.borderColor = `${defaultColor}40`;
                    el.style.transform = 'scale(1)';
                    el.style.boxShadow = 'none';
                    el.style.color = defaultColor;
                  }}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '20px', color: 'white', letterSpacing: '3px', marginBottom: '20px' }}>QUICK LINKS</h4>
            {['Home', 'About', 'Fighters', 'Schedule', 'Gallery', 'Membership', 'Contact'].map(l => (
              <Link key={l} href={`#${l.toLowerCase()}`}
                style={{ display: 'block', color: '#6b7280', fontSize: '14px', marginBottom: '10px', textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#FF0033'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#6b7280'; }}>
                {l}
              </Link>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '20px', color: 'white', letterSpacing: '3px', marginBottom: '20px' }}>CONTACT</h4>
            <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '10px' }}>Nagpur, Maharashtra</p>
            <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '10px' }}>India - 440001</p>
            <p style={{ color: '#FF0033', fontSize: '14px', marginBottom: '10px' }}>+91 99999 99999</p>
            <a href="https://instagram.com/hades_mma" target="_blank" rel="noopener noreferrer"
              style={{ color: '#E1306C', fontSize: '14px', textDecoration: 'none' }}>@hades_mma</a>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: '#4b5563', fontSize: '12px', letterSpacing: '3px' }}>© 2025 HADES MMA. ALL RIGHTS RESERVED.</p>
          <p style={{ color: '#4b5563', fontSize: '12px' }}>Designed for Nagpur's finest fighters.</p>
        </div>
      </div>
    </footer>
  );
}
