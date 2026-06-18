'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Trophy, Zap, Target, Award } from 'lucide-react';

const fighters = [
  {
    name: 'ARJUN SINGH', role: 'Head Coach', specialty: 'MMA / BJJ', record: '15-3',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80',
    color: '#FF0033',
    stats: { ko: 60, sub: 25, dec: 15 },
    country: 'India', weight: 'Lightweight',
  },
  {
    name: 'RAHUL DESHMUKH', role: 'Pro Fighter', specialty: 'Muay Thai / Wrestling', record: '12-2',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    color: '#FF0033',
    stats: { ko: 45, sub: 35, dec: 20 },
    country: 'India', weight: 'Welterweight',
  },
  {
    name: 'VIKRAM PATIL', role: 'Pro Fighter', specialty: 'Boxing / MMA', record: '8-1',
    img: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=400&q=80',
    color: '#FF0033',
    stats: { ko: 75, sub: 12, dec: 13 },
    country: 'India', weight: 'Featherweight',
  },
  {
    name: 'SIDDHARTH RAO', role: 'Amateur', specialty: 'Kickboxing', record: '6-0',
    img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&q=80',
    color: '#FF0033',
    stats: { ko: 83, sub: 0, dec: 17 },
    country: 'India', weight: 'Bantamweight',
  },
];

function StatBar({ label, value, color, icon: Icon }: { label: string; value: number; color: string; icon: any }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Icon size={11} color={color} />
          <span style={{ fontSize: '10px', color: '#9ca3af', letterSpacing: '2px' }}>{label}</span>
        </div>
        <span style={{ fontSize: '11px', fontWeight: 700, color: 'white' }}>{value}%</span>
      </div>
      <div style={{ height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ height: '100%', background: `linear-gradient(90deg, ${color}, ${color}99)`, borderRadius: '2px' }}
        />
      </div>
    </div>
  );
}

export function FightersSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="fighters" style={{ padding: '96px 24px', background: '#030303' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '5px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '16px' }}>OUR TEAM</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(48px, 7vw, 90px)', color: 'white', lineHeight: 1 }}>
            MEET THE <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>WARRIORS</span>
          </motion.h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
          {fighters.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHoveredId(f.name)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', cursor: 'pointer', height: '420px' }}
            >
              {/* Image with Ken Burns */}
              <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                <motion.div
                  animate={{ scale: hoveredId === f.name ? 1.1 : 1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  style={{ width: '100%', height: '100%', position: 'relative' }}
                >
                  <Image src={f.img} alt={f.name} fill style={{ objectFit: 'cover' }} />
                </motion.div>
              </div>

              {/* Gradient overlay */}
              <div style={{ position: 'absolute', inset: 0, background: hoveredId === f.name ? 'linear-gradient(to top, rgba(3,3,3,0.98) 50%, rgba(3,3,3,0.4) 100%)' : 'linear-gradient(to top, rgba(3,3,3,0.9) 40%, rgba(3,3,3,0.1) 100%)', transition: 'all 0.4s' }} />

              {/* Red top accent */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: hoveredId === f.name ? 'linear-gradient(90deg, #FF0033, #ff4466)' : 'transparent', transition: 'all 0.3s' }} />

              {/* Content */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px' }}>
                {/* Basic info always visible */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '2px', padding: '3px 10px', borderRadius: '20px', background: 'rgba(255,0,51,0.15)', color: '#FF0033', border: '1px solid rgba(255,0,51,0.3)' }}>{f.role}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Trophy size={12} color="#FF0033" />
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#FF0033' }}>{f.record}</span>
                  </div>
                </div>
                <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '22px', color: 'white', letterSpacing: '3px', marginBottom: '2px' }}>{f.name}</h3>
                <p style={{ color: '#9ca3af', fontSize: '12px', marginBottom: '12px' }}>{f.specialty} · {f.weight}</p>

                {/* Stats — show on hover */}
                <AnimatePresence>
                  {hoveredId === f.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div style={{ height: '1px', background: 'rgba(255,0,51,0.2)', marginBottom: '12px' }} />
                      <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '3px', color: '#FF0033', marginBottom: '10px' }}>FIGHT RECORD BREAKDOWN</p>
                      <StatBar label="KO / TKO" value={f.stats.ko} color="#FF0033" icon={Zap} />
                      <StatBar label="SUBMISSION" value={f.stats.sub} color="#ff6680" icon={Target} />
                      <StatBar label="DECISION" value={f.stats.dec} color="#ff9999" icon={Award} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Border glow on hover */}
              <div style={{ position: 'absolute', inset: 0, borderRadius: '20px', border: hoveredId === f.name ? '1px solid rgba(255,0,51,0.4)' : '1px solid rgba(255,255,255,0.04)', boxShadow: hoveredId === f.name ? '0 0 20px rgba(255,0,51,0.1)' : 'none', transition: 'all 0.3s', pointerEvents: 'none' }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
