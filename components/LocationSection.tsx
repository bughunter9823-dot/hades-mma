'use client';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, ExternalLink, Clock } from 'lucide-react';

const contacts = [
  { icon: MapPin, label: 'ADDRESS', value: 'Hades MMA Academy, Nagpur, Maharashtra', color: '#FF0033', href: 'https://maps.app.goo.gl/8iZNibpdz5a1eMv6A' },
  { icon: Phone, label: 'PHONE', value: '+91 99999 99999', color: '#ffffff', href: 'tel:+919999999999' },
  { icon: MessageCircle, label: 'WHATSAPP', value: 'Chat with us', color: '#25D366', href: 'https://wa.me/919999999999' },
  { icon: ExternalLink, label: 'INSTAGRAM', value: '@hades_mma', color: '#E1306C', href: 'https://instagram.com/hades_mma' },
  { icon: Clock, label: 'HOURS', value: 'Mon-Sat: 6AM-10PM | Sun: 8AM-6PM', color: '#FFD700', href: null },
];

export function LocationSection() {
  return (
    <section id="contact" style={{ padding: 'clamp(48px, 8vw, 96px) clamp(16px, 4vw, 48px)', background: '#050505' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '4px', fontSize: '10px', textTransform: 'uppercase', marginBottom: '12px' }}>FIND US</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(40px, 7vw, 80px)', color: 'white', lineHeight: 1 }}>
            OUR <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>ARENA</span>
          </motion.h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '32px', alignItems: 'start' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,0,51,0.25)', boxShadow: '0 0 20px rgba(255,0,51,0.08)', height: 'clamp(250px, 40vw, 400px)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d238131.38!2d78.8718!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x264f3a2a4a4a4a4a!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="Hades MMA Location"
              />
            </div>
            <a href="https://maps.app.goo.gl/8iZNibpdz5a1eMv6A" target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '12px', padding: '12px', borderRadius: '10px', background: 'linear-gradient(135deg, #FF0033, #cc0000)', color: 'white', fontWeight: 700, letterSpacing: '2px', fontSize: '12px', textDecoration: 'none', boxShadow: '0 0 16px rgba(255,0,51,0.3)' }}>
              <MapPin size={16} /> OPEN IN MAPS
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ background: 'rgba(13,13,13,0.9)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,0,51,0.08)', borderRadius: '16px', padding: '20px' }}>
              <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '24px', color: 'white', letterSpacing: '2px', marginBottom: '16px' }}>GET IN TOUCH</h3>
              {contacts.map(c => {
                const Icon = c.icon;
                const inner = (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '10px', borderRadius: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: `${c.color}15`, border: `1px solid ${c.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={16} color={c.color} />
                    </div>
                    <div>
                      <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '2px', color: '#6b7280', marginBottom: '2px' }}>{c.label}</p>
                      <p style={{ color: '#d1d5db', fontSize: '13px' }}>{c.value}</p>
                    </div>
                  </div>
                );
                return c.href
                  ? <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>{inner}</a>
                  : <div key={c.label}>{inner}</div>;
              })}
            </div>

            <div style={{ background: 'linear-gradient(135deg, rgba(255,0,51,0.08), rgba(150,0,30,0.08))', border: '1px solid rgba(255,0,51,0.15)', borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
              <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '28px', color: 'white', marginBottom: '6px' }}>READY TO FIGHT?</h3>
              <p style={{ color: '#9ca3af', fontSize: '13px', marginBottom: '20px' }}>Join Nagpur&apos;s most elite MMA academy.</p>
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '10px', background: 'linear-gradient(135deg, #FF0033, #cc0000)', color: 'white', fontWeight: 700, letterSpacing: '2px', fontSize: '12px', textDecoration: 'none', boxShadow: '0 0 16px rgba(255,0,51,0.3)' }}>
                <MessageCircle size={16} /> WHATSAPP US
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
