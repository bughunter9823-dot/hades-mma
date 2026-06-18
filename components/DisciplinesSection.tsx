'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const disciplines = [
  {
    title: 'WRESTLING',
    desc: 'Dominate the ground game. Control position, control the fight.',
    img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&q=80',
    stat: '3x National Champions',
  },
  {
    title: 'BOXING',
    desc: 'Sharp hands. Devastating combinations. The sweet science.',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    stat: '15+ Pro Boxers',
  },
  {
    title: 'JIU-JITSU',
    desc: 'Submission mastery. The gentle art that ends fights.',
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    stat: 'IBJJF Certified',
  },
  {
    title: 'KICKBOXING',
    desc: 'Explosive striking. Lethal kicks. K-1 & Muay Thai systems.',
    img: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&q=80',
    stat: '50+ Amateurs',
  },
];

export function DisciplinesSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section style={{ padding: '96px 24px', background: '#050505' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'flex-end', marginBottom: '64px' }}>
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '5px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '16px' }}>WHAT WE TEACH</p>
            <h2 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(48px, 6vw, 80px)', color: 'white', lineHeight: 0.9 }}>
              COMBAT<br />
              <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>DISCIPLINES</span>
            </h2>
          </motion.div>
          <motion.p initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            style={{ color: '#6b7280', fontSize: '16px', lineHeight: 1.8 }}>
            We train complete fighters. Every discipline is taught by world-class coaches who have competed at the highest levels of combat sports.
          </motion.p>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
          {disciplines.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: 'relative', borderRadius: '16px', overflow: 'hidden',
                height: '380px', cursor: 'pointer',
                transform: hovered === i ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'transform 0.4s cubic-bezier(0.23,1,0.32,1)',
                boxShadow: hovered === i ? '0 20px 40px rgba(0,0,0,0.6), 0 0 20px rgba(255,0,51,0.1)' : '0 4px 20px rgba(0,0,0,0.4)',
              }}
            >
              {/* Image */}
              <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                <Image src={d.img} alt={d.title} fill
                  style={{ objectFit: 'cover', transform: hovered === i ? 'scale(1.08)' : 'scale(1)', transition: 'transform 0.6s ease' }} />
              </div>

              {/* Overlay */}
              <div style={{ position: 'absolute', inset: 0, background: hovered === i ? 'linear-gradient(to top, rgba(5,5,5,0.97) 50%, rgba(5,5,5,0.5) 100%)' : 'linear-gradient(to top, rgba(5,5,5,0.9) 40%, rgba(5,5,5,0.2) 100%)', transition: 'all 0.4s' }} />

              {/* Top red line */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: hovered === i ? '#FF0033' : 'transparent', transition: 'all 0.3s', boxShadow: hovered === i ? '0 0 10px rgba(255,0,51,0.6)' : 'none' }} />

              {/* Number */}
              <div style={{ position: 'absolute', top: '20px', right: '20px', fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '48px', color: 'rgba(255,0,51,0.12)', lineHeight: 1 }}>
                0{i + 1}
              </div>

              {/* Content */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px' }}>
                <div style={{ height: '2px', width: hovered === i ? '40px' : '20px', background: '#FF0033', marginBottom: '16px', transition: 'width 0.3s' }} />
                <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '28px', color: 'white', letterSpacing: '3px', marginBottom: '8px' }}>{d.title}</h3>
                <p style={{ color: '#9ca3af', fontSize: '13px', lineHeight: 1.6, marginBottom: '16px', opacity: hovered === i ? 1 : 0.7, transition: 'opacity 0.3s' }}>{d.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: hovered === i ? 1 : 0, transform: hovered === i ? 'translateY(0)' : 'translateY(8px)', transition: 'all 0.3s' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FF0033' }} />
                  <span style={{ fontSize: '11px', color: '#FF0033', letterSpacing: '2px', fontWeight: 600 }}>{d.stat}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
