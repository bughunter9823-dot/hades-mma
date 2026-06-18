'use client';
import { motion } from 'framer-motion';
import { Target, Flame, Users, Award } from 'lucide-react';

const values = [
  { icon: Target, title: 'PRECISION', desc: 'Every technique perfected. Every movement intentional. We train with purpose.', color: '#FF0033' },
  { icon: Flame, title: 'INTENSITY', desc: 'No shortcuts. No excuses. Pure dedication to the craft of combat sports.', color: '#ff4466' },
  { icon: Users, title: 'BROTHERHOOD', desc: 'A family forged in sweat and sacrifice. We rise together, we fight together.', color: '#cc0000' },
  { icon: Award, title: 'EXCELLENCE', desc: 'Championship mindset from day one. We produce champions, not just fighters.', color: '#ff6680' },
];

export function AboutSection() {
  return (
    <section id="about" style={{ padding: '96px 24px', background: '#030303', position: 'relative', overflow: 'hidden' }}>
      {/* Side accent */}
      <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: '3px', height: '200px', background: 'linear-gradient(to bottom, transparent, #FF0033, transparent)' }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '5px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '16px' }}>OUR STORY</p>
            <h2 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', lineHeight: 0.9, marginBottom: '32px' }}>
              <span style={{ display: 'block', fontSize: 'clamp(48px, 6vw, 80px)', color: 'white' }}>BORN IN</span>
              <span style={{ display: 'block', fontSize: 'clamp(48px, 6vw, 80px)', background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>NAGPUR.</span>
              <span style={{ display: 'block', fontSize: 'clamp(48px, 6vw, 80px)', color: 'white' }}>BUILT FOR</span>
              <span style={{ display: 'block', fontSize: 'clamp(48px, 6vw, 80px)', background: 'linear-gradient(135deg, #cc0000, #FF0033)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>BATTLE.</span>
            </h2>
            <p style={{ color: '#9ca3af', fontSize: '17px', lineHeight: 1.8, marginBottom: '20px' }}>
              Hades MMA was founded with a singular vision: to create a world-class combat sports ecosystem in the heart of India. We are not just a gym — we are a movement.
            </p>
            <p style={{ color: '#9ca3af', fontSize: '17px', lineHeight: 1.8, marginBottom: '32px' }}>
              From grassroots fighters to professional athletes, we provide the training, coaching, and competitive platform needed to reach the pinnacle of MMA.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to right, rgba(255,0,51,0.5), transparent)' }} />
              <span style={{ color: '#6b7280', fontSize: '12px', letterSpacing: '4px' }}>EST. 2014</span>
            </div>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.04, y: -4 }}
                  style={{ background: 'rgba(13,13,13,0.9)', backdropFilter: 'blur(20px)', border: `1px solid ${v.color}18`, borderRadius: '16px', padding: '24px', transition: 'all 0.3s', cursor: 'default' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.border = `1px solid ${v.color}40`; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 20px ${v.color}10`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.border = `1px solid ${v.color}18`; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}
                >
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${v.color}12`, border: `1px solid ${v.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                    <Icon size={24} color={v.color} />
                  </div>
                  <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '22px', color: 'white', letterSpacing: '3px', marginBottom: '8px' }}>{v.title}</h3>
                  <p style={{ color: '#6b7280', fontSize: '13px', lineHeight: 1.6 }}>{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
