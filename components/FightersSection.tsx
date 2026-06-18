'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Trophy, Zap, Target, Award } from 'lucide-react';

const fighters = [
  { name: 'ARJUN SINGH', role: 'Head Coach', specialty: 'MMA / BJJ', record: '15-3', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80', color: '#FF0033', stats: { ko: 60, sub: 25, dec: 15 } },
  { name: 'RAHUL DESHMUKH', role: 'Pro Fighter', specialty: 'Muay Thai', record: '12-2', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80', color: '#FF0033', stats: { ko: 45, sub: 35, dec: 20 } },
  { name: 'VIKRAM PATIL', role: 'Pro Fighter', specialty: 'Boxing / MMA', record: '8-1', img: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=400&q=80', color: '#FF0033', stats: { ko: 75, sub: 12, dec: 13 } },
  { name: 'SIDDHARTH RAO', role: 'Amateur', specialty: 'Kickboxing', record: '6-0', img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&q=80', color: '#FF0033', stats: { ko: 83, sub: 0, dec: 17 } },
];

function StatBar({ label, value, color, icon: Icon }: { label: string; value: number; color: string; icon: any }) {
  return (
    <div style={{ marginBottom: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Icon size={10} color={color} />
          <span style={{ fontSize: '9px', color: '#9ca3af', letterSpacing: '1px' }}>{label}</span>
        </div>
        <span style={{ fontSize: '10px', fontWeight: 700, color: 'white' }}>{value}%</span>
      </div>
      <div style={{ height: '3px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
        <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.8 }}
          style={{ height: '100%', background: `linear-gradient(90deg, ${color}, ${color}80)`, borderRadius: '2px' }} />
      </div>
    </div>
  );
}

export function FightersSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  return (
    <section id="fighters" style={{ padding: 'clamp(48px, 8vw, 96px) clamp(16px, 4vw, 48px)', background: '#050505' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '4px', fontSize: '10px', textTransform: 'uppercase', marginBottom: '12px' }}>OUR TEAM</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(40px, 7vw, 80px)', color: 'white', lineHeight: 1 }}>
            MEET THE <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>WARRIORS</span>
          </motion.h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px' }}>
          {fighters.map((f, i) => (
            <motion.div key={f.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHoveredId(f.name)} onMouseLeave={() => setHoveredId(null)}
              style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', height: 'clamp(300px, 40vw, 400px)', transform: hoveredId === f.name ? 'translateY(-6px)' : 'translateY(0)', transition: 'transform 0.4s ease' }}>
              <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                <motion.div animate={{ scale: hoveredId === f.name ? 1.08 : 1 }} transition={{ duration: 0.5 }} style={{ width: '100%', height: '100%', position: 'relative' }}>
                  <Image src={f.img} alt={f.name} fill style={{ objectFit: 'cover' }} />
                </motion.div>
              </div>
              <div style={{ position: 'absolute', inset: 0, background: hoveredId === f.name ? 'linear-gradient(to top, rgba(5,5,5,0.98) 55%, rgba(5,5,5,0.3) 100%)' : 'linear-gradient(to top, rgba(5,5,5,0.9) 40%, rgba(5,5,5,0.1) 100%)', transition: 'all 0.4s' }} />
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: hoveredId === f.name ? '#FF0033' : 'transparent', transition: 'all 0.3s' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '1px', padding: '3px 8px', borderRadius: '20px', background: 'rgba(255,0,51,0.15)', color: '#FF0033', border: '1px solid rgba(255,0,51,0.3)' }}>{f.role}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <Trophy size={10} color="#FF0033" />
                    <span style={{ fontSize: '10px', fontWeight: 700, color: '#FF0033' }}>{f.record}</span>
                  </div>
                </div>
                <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(16px, 3vw, 20px)', color: 'white', letterSpacing: '2px', marginBottom: '2px' }}>{f.name}</h3>
                <p style={{ color: '#9ca3af', fontSize: '11px', marginBottom: '10px' }}>{f.specialty}</p>
                <AnimatePresence>
                  {hoveredId === f.name && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}>
                      <div style={{ height: '1px', background: 'rgba(255,0,51,0.2)', marginBottom: '10px' }} />
                      <StatBar label="KO / TKO" value={f.stats.ko} color="#FF0033" icon={Zap} />
                      <StatBar label="SUBMISSION" value={f.stats.sub} color="#ff6680" icon={Target} />
                      <StatBar label="DECISION" value={f.stats.dec} color="#ff9999" icon={Award} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div style={{ position: 'absolute', inset: 0, borderRadius: '16px', border: hoveredId === f.name ? '1px solid rgba(255,0,51,0.35)' : '1px solid rgba(255,255,255,0.04)', transition: 'all 0.3s', pointerEvents: 'none' }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
