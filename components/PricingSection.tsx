'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Shield, Trophy, Star } from 'lucide-react';

const plans = [
  { name: 'MONTHLY', price: { m: 2000, y: 1800 }, period: 'month', icon: Zap, color: '#FF0033', features: ['All MMA Classes', 'Open Mat Access', 'Locker Room', 'Basic Nutrition Guide'], popular: false },
  { name: 'QUARTERLY', price: { m: 5000, y: 4500 }, period: '3 months', icon: Shield, color: '#FF0033', features: ['All MMA Classes', 'Open Mat Access', 'Locker Room', 'Nutrition Guide', 'Video Analysis', '1 PT Session/month'], popular: true },
  { name: '6-MONTH', price: { m: 8000, y: 7200 }, period: '6 months', icon: Trophy, color: '#ff4466', features: ['All MMA Classes', 'Open Mat Access', 'Locker Room', 'Full Nutrition Plan', 'Video Analysis', '2 PT Sessions/month', 'Fight Camp Access'], popular: false },
  { name: 'YEARLY', price: { m: 14000, y: 12600 }, period: 'year', icon: Star, color: '#FFD700', features: ['All MMA Classes', 'Unlimited Open Mat', 'Premium Locker', 'Custom Nutrition Plan', 'Full Video Analysis', 'Unlimited PT Sessions', 'Fight Camp Access', 'Competition Support'], popular: false },
];

export function PricingSection() {
  const [yearly, setYearly] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="membership" style={{ padding: '96px 24px', background: '#030303' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '5px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '16px' }}>MEMBERSHIP PLANS</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(48px, 7vw, 90px)', color: 'white', lineHeight: 1, marginBottom: '24px' }}>
            JOIN THE <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>SQUAD</span>
          </motion.h2>
          <p style={{ color: '#9ca3af', fontSize: '16px', marginBottom: '32px' }}>
            Registration Fee: <span style={{ color: '#FF0033', fontWeight: 700 }}>₹500/-</span> (One-time)
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
            <span style={{ fontSize: '14px', fontWeight: 500, color: !yearly ? 'white' : '#6b7280' }}>Monthly</span>
            <button onClick={() => setYearly(!yearly)}
              style={{ position: 'relative', width: '56px', height: '28px', borderRadius: '14px', background: yearly ? '#FF0033' : '#374151', border: 'none', cursor: 'pointer', transition: 'background 0.3s', boxShadow: yearly ? '0 0 12px rgba(255,0,51,0.4)' : 'none' }}>
              <span style={{ position: 'absolute', top: '2px', left: yearly ? '30px' : '2px', width: '24px', height: '24px', borderRadius: '50%', background: 'white', transition: 'left 0.3s', display: 'block' }} />
            </button>
            <span style={{ fontSize: '14px', fontWeight: 500, color: yearly ? 'white' : '#6b7280' }}>
              Yearly <span style={{ color: '#4ade80', fontSize: '12px' }}>(Save 10%)</span>
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            const price = yearly ? plan.price.y : plan.price.m;
            const isHov = hovered === plan.name;
            return (
              <motion.div key={plan.name}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onMouseEnter={() => setHovered(plan.name)}
                onMouseLeave={() => setHovered(null)}
                style={{ position: 'relative', borderRadius: '20px', padding: '28px', background: 'rgba(13,13,13,0.9)', backdropFilter: 'blur(20px)', border: plan.popular ? '1px solid rgba(255,0,51,0.35)' : '1px solid rgba(255,255,255,0.05)', boxShadow: plan.popular ? '0 0 25px rgba(255,0,51,0.1)' : isHov ? '0 0 20px rgba(255,0,51,0.08)' : 'none', transition: 'all 0.3s' }}>
                {plan.popular && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', padding: '4px 16px', borderRadius: '20px', background: 'linear-gradient(135deg, #FF0033, #cc0000)', fontSize: '10px', fontWeight: 700, color: 'white', letterSpacing: '2px', whiteSpace: 'nowrap', boxShadow: '0 0 12px rgba(255,0,51,0.4)' }}>MOST POPULAR</div>
                )}
                {/* Top red line on hover */}
                <div style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: '2px', background: isHov || plan.popular ? 'linear-gradient(90deg, transparent, #FF0033, transparent)' : 'transparent', borderRadius: '1px', transition: 'all 0.3s' }} />

                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${plan.color}15`, border: `1px solid ${plan.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Icon size={24} color={plan.color} />
                </div>
                <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '24px', color: 'white', letterSpacing: '3px', marginBottom: '12px' }}>{plan.name}</h3>
                <div style={{ marginBottom: '24px' }}>
                  <span style={{ fontSize: '40px', fontWeight: 900, color: 'white' }}>₹{price.toLocaleString('en-IN')}</span>
                  <span style={{ color: '#6b7280', fontSize: '13px', marginLeft: '8px' }}>/ {plan.period}</span>
                </div>
                <ul style={{ listStyle: 'none', marginBottom: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#d1d5db' }}>
                      <Check size={15} color={plan.color} style={{ flexShrink: 0 }} />{f}
                    </li>
                  ))}
                </ul>
                <button style={{ width: '100%', padding: '12px', borderRadius: '12px', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', cursor: 'pointer', transition: 'all 0.3s', background: plan.popular ? 'linear-gradient(135deg, #FF0033, #cc0000)' : 'transparent', border: plan.popular ? 'none' : '1px solid rgba(255,0,51,0.4)', color: 'white', boxShadow: plan.popular ? '0 0 16px rgba(255,0,51,0.3)' : 'none' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.04)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}>
                  GET STARTED
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
