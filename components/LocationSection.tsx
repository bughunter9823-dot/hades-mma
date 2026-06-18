'use client';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, ExternalLink, Clock } from 'lucide-react';

const contacts = [
  { icon: MapPin, label: 'ADDRESS', value: 'Hades MMA Academy, Nagpur, Maharashtra, India', color: '#FF0033', href: 'https://maps.app.goo.gl/8iZNibpdz5a1eMv6A' },
  { icon: Phone, label: 'PHONE', value: '+91 99999 99999', color: '#ffffff', href: 'tel:+919999999999' },
  { icon: MessageCircle, label: 'WHATSAPP', value: 'Chat with us on WhatsApp', color: '#25D366', href: 'https://wa.me/919999999999' },
  { icon: ExternalLink, label: 'INSTAGRAM', value: '@hades_mma', color: '#E1306C', href: 'https://instagram.com/hades_mma' },
  { icon: Clock, label: 'HOURS', value: 'Mon-Sat: 6AM–10PM | Sun: 8AM–6PM', color: '#FFD700', href: null },
];

export function LocationSection() {
  return (
    <section id="contact" style={{ padding: '96px 24px', background: '#030303' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '5px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '16px' }}>FIND US</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(48px, 7vw, 90px)', color: 'white', lineHeight: 1 }}>
            OUR <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>ARENA</span>
          </motion.h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
          {/* Map */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,0,51,0.3)', boxShadow: '0 0 30px rgba(255,0,51,0.1)', height: '420px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.902!2d79.0882!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x264f3a2a4a4a4a4a!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="Hades MMA Location - Nagpur"
              />
            </div>
            {/* Open in Maps button */}
            <a href="https://maps.app.goo.gl/8iZNibpdz5a1eMv6A" target="_blank" rel="noopener noreferrer"
              className="neon-btn"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '16px', padding: '14px', borderRadius: '12px', color: 'white', fontWeight: 700, letterSpacing: '3px', fontSize: '13px', textDecoration: 'none' }}>
              <MapPin size={18} /> OPEN IN MAPS
            </a>
          </motion.div>

          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'rgba(13,13,13,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,0,51,0.08)', borderRadius: '20px', padding: '28px' }}>
              <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '28px', color: 'white', letterSpacing: '3px', marginBottom: '24px' }}>GET IN TOUCH</h3>
              {contacts.map(c => {
                const Icon = c.icon;
                const inner = (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '12px', borderRadius: '12px', transition: 'background 0.3s' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${c.color}15`, border: `1px solid ${c.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} color={c.color} />
                    </div>
                    <div>
                      <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '3px', color: '#6b7280', marginBottom: '4px' }}>{c.label}</p>
                      <p style={{ color: '#d1d5db', fontSize: '14px' }}>{c.value}</p>
                    </div>
                  </div>
                );
                return c.href
                  ? <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>{inner}</a>
                  : <div key={c.label}>{inner}</div>;
              })}
            </div>

            <div style={{ background: 'linear-gradient(135deg, rgba(255,0,51,0.1), rgba(150,0,30,0.1))', border: '1px solid rgba(255,0,51,0.2)', borderRadius: '20px', padding: '28px', textAlign: 'center' }}>
              <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '32px', color: 'white', marginBottom: '8px' }}>READY TO FIGHT?</h3>
              <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '24px' }}>Join Nagpur's most elite MMA academy today.</p>
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer"
                className="neon-btn"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '14px 32px', borderRadius: '12px', color: 'white', fontWeight: 700, letterSpacing: '3px', fontSize: '13px', textDecoration: 'none' }}>
                <MessageCircle size={18} /> WHATSAPP US NOW
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
