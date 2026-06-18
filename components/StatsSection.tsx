'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 250, suffix: '+', label: 'Fighters Trained', desc: 'From amateur to professional' },
  { value: 35, suffix: '+', label: 'Professional Fights', desc: 'Promoted across India' },
  { value: 15, suffix: '+', label: 'Countries Represented', desc: 'International reach' },
  { value: 10, suffix: '+', label: 'Years Excellence', desc: 'Nagpur\'s finest since 2014' },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = duration / value;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= value) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(52px, 6vw, 80px)', color: 'white', lineHeight: 1 }}>
      {count}{suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section style={{ padding: '96px 24px', background: '#050505', position: 'relative', overflow: 'hidden' }}>
      {/* Background text */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '200px', color: 'rgba(255,0,51,0.03)', whiteSpace: 'nowrap', pointerEvents: 'none', userSelect: 'none' }}>
        HADES MMA
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '5px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '16px' }}>BY THE NUMBERS</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(48px, 7vw, 90px)', color: 'white', lineHeight: 1 }}>
            THE <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>LEGACY</span>
          </motion.h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px' }}>
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              style={{
                padding: '48px 32px', textAlign: 'center',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                position: 'relative', overflow: 'hidden',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,0,51,0.04)';
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,0,51,0.2)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.02)';
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.05)';
              }}
            >
              {/* Top accent */}
              <div style={{ position: 'absolute', top: 0, left: '30%', right: '30%', height: '2px', background: 'linear-gradient(90deg, transparent, #FF0033, transparent)' }} />

              <AnimatedCounter value={s.value} suffix={s.suffix} />
              <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '18px', color: '#FF0033', letterSpacing: '3px', marginTop: '8px', marginBottom: '8px' }}>{s.label}</div>
              <div style={{ fontSize: '12px', color: '#6b7280', letterSpacing: '1px' }}>{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
