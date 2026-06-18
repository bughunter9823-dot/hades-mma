'use client';
import { motion } from 'framer-motion';
import { Target, Flame, Users, Award } from 'lucide-react';

const values = [
  { icon: Target, title: 'PRECISION', desc: 'Every technique perfected. Every movement intentional.', color: '#FF0033' },
  { icon: Flame, title: 'INTENSITY', desc: 'No shortcuts. No excuses. Pure dedication to combat.', color: '#ff4466' },
  { icon: Users, title: 'BROTHERHOOD', desc: 'A family forged in sweat. We rise together.', color: '#cc0000' },
  { icon: Award, title: 'EXCELLENCE', desc: 'Championship mindset from day one.', color: '#ff6680' },
];

export function AboutSection() {
  return (
    <section id="about" style={{ padding: 'clamp(48px, 8vw, 96px) clamp(16px, 4vw, 48px)', background: '#050505' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '48px', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '4px', fontSize: '10px', textTransform: 'uppercase', marginBottom: '16px' }}>OUR STORY</p>
            <h2 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', lineHeight: 0.95, marginBottom: '24px' }}>
              <span style={{ display: 'block', fontSize: 'clamp(40px, 7vw, 72px)', color: 'white' }}>BORN IN</span>
              <span style={{ display: 'block', fontSize: 'clamp(40px, 7vw, 72px)', background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>NAGPUR.</span>
              <span style={{ display: 'block', fontSize: 'clamp(40px, 7vw, 72px)', color: 'white' }}>BUILT FOR</span>
              <span style={{ display: 'block', fontSize: 'clamp(40px, 7vw, 72px)', background: 'linear-gradient(135deg, #cc0000, #FF0033)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>BATTLE.</span>
            </h2>
            <p style={{ color: '#9ca3af', fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.8, marginBottom: '16px' }}>
              Hades MMA was founded with a singular vision: to create a world-class combat sports ecosystem in the heart of India.
            </p>
            <p style={{ color: '#9ca3af', fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.8 }}>
              From grassroots fighters to professional athletes, we provide the training and competitive platform needed to reach the pinnacle of MMA.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  style={{ background: 'rgba(13,13,13,0.9)', backdropFilter: 'blur(20px)', border: `1px solid ${v.color}18`, borderRadius: '16px', padding: '20px', transition: 'all 0.3s' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: `${v.color}12`, border: `1px solid ${v.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                    <Icon size={22} color={v.color} />
                  </div>
                  <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '20px', color: 'white', letterSpacing: '2px', marginBottom: '6px' }}>{v.title}</h3>
                  <p style={{ color: '#6b7280', fontSize: '12px', lineHeight: 1.6 }}>{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
