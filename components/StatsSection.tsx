'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 250, suffix: '+', label: 'Fighters Trained', desc: 'Amateur to professional' },
  { value: 35, suffix: '+', label: 'Professional Fights', desc: 'Promoted across India' },
  { value: 15, suffix: '+', label: 'Countries', desc: 'International reach' },
  { value: 10, suffix: '+', label: 'Years Excellence', desc: 'Since 2014' },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const timer = setInterval(() => { start += 1; setCount(start); if (start >= value) clearInterval(timer); }, 2000 / value);
    return () => clearInterval(timer);
  }, [inView, value]);
  return <span ref={ref} style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(40px, 7vw, 72px)', color: 'white', lineHeight: 1 }}>{count}{suffix}</span>;
}

export function StatsSection() {
  return (
    <section style={{ padding: 'clamp(48px, 8vw, 96px) clamp(16px, 4vw, 48px)', background: '#050505' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '4px', fontSize: '10px', textTransform: 'uppercase', marginBottom: '12px' }}>BY THE NUMBERS</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(40px, 7vw, 80px)', color: 'white', lineHeight: 1 }}>
            THE <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>LEGACY</span>
          </motion.h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '2px' }}>
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ padding: 'clamp(24px, 4vw, 48px) clamp(16px, 3vw, 32px)', textAlign: 'center', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', position: 'relative', transition: 'all 0.3s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,0,51,0.04)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,0,51,0.2)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.02)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.05)'; }}>
              <div style={{ position: 'absolute', top: 0, left: '30%', right: '30%', height: '2px', background: 'linear-gradient(90deg, transparent, #FF0033, transparent)' }} />
              <AnimatedCounter value={s.value} suffix={s.suffix} />
              <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(14px, 2vw, 18px)', color: '#FF0033', letterSpacing: '2px', marginTop: '6px', marginBottom: '4px' }}>{s.label}</div>
              <div style={{ fontSize: '11px', color: '#6b7280' }}>{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
