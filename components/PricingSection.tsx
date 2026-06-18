'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Shield, Trophy, Star } from 'lucide-react';

const plans = [
  { name: 'MONTHLY', price: { m: 2000, y: 1800 }, period: 'month', icon: Zap, color: '#FF0033', features: ['All MMA Classes', 'Open Mat Access', 'Locker Room', 'Basic Nutrition Guide'], popular: false },
  { name: 'QUARTERLY', price: { m: 5000, y: 4500 }, period: '3 months', icon: Shield, color: '#FF0033', features: ['All MMA Classes', 'Open Mat Access', 'Locker Room', 'Nutrition Guide', 'Video Analysis', '1 PT Session/month'], popular: true },
  { name: '6-MONTH', price: { m: 8000, y: 7200 }, period: '6 months', icon: Trophy, color: '#ff4466', features: ['All MMA Classes', 'Open Mat Access', 'Full Nutrition Plan', 'Video Analysis', '2 PT Sessions/month', 'Fight Camp Access'], popular: false },
  { name: 'YEARLY', price: { m: 14000, y: 12600 }, period: 'year', icon: Star, color: '#FFD700', features: ['All MMA Classes', 'Unlimited Open Mat', 'Premium Locker', 'Custom Nutrition Plan', 'Unlimited PT Sessions', 'Fight Camp Access', 'Competition Support'], popular: false },
];

export function PricingSection() {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="membership" style={{ padding: 'clamp(48px, 8vw, 96px) clamp(16px, 4vw, 48px)', background: '#050505' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '4px', fontSize: '10px', textTransform: 'uppercase', marginBottom: '12px' }}>MEMBERSHIP PLANS</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(40px, 7vw, 80px)', color: 'white', lineHeight: 1, marginBottom: '16px' }}>
            JOIN THE <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>SQUAD</span>
          </motion.h2>
          <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '24px' }}>Registration Fee: <span style={{ color: '#FF0033', fontWeight: 700 }}>₹500/-</span> (One-time)</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: 500, color: !yearly ? 'white' : '#6b7280' }}>Monthly</span>
            <button onClick={() => setYearly(!yearly)} style={{ position: 'relative', width: '48px', height: '24px', borderRadius: '12px', background: yearly ? '#FF0033' : '#374151', border: 'none', cursor: 'pointer', transition: 'background 0.3s' }}>
              <span style={{ position: 'absolute', top: '2px', left: yearly ? '26px' : '2px', width: '20px', height: '20px', borderRadius: '50%', background: 'white', transition: 'left 0.3s', display: 'block' }} />
            </button>
            <span style={{ fontSize: '13px', fontWeight: 500, color: yearly ? 'white' : '#6b7280' }}>Yearly <span style={{ color: '#4ade80', fontSize: '11px' }}>(Save 10%)</span></span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px' }}>
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            const price = yearly ? plan.price.y : plan.price.m;
            return (
              <motion.div key={plan.name}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                style={{ position: 'relative', borderRadius: '16px', padding: 'clamp(20px, 3vw, 28px)', background: 'rgba(13,13,13,0.9)', backdropFilter: 'blur(20px)', border: plan.popular ? '1px solid rgba(255,0,51,0.35)' : '1px solid rgba(255,255,255,0.05)', boxShadow: plan.popular ? '0 0 25px rgba(255,0,51,0.1)' : 'none', transition: 'all 0.3s' }}>
                {plan.popular && <div style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', padding: '3px 12px', borderRadius: '20px', background: 'linear-gradient(135deg, #FF0033, #cc0000)', fontSize: '9px', fontWeight: 700, color: 'white', letterSpacing: '2px', whiteSpace: 'nowrap' }}>MOST POPULAR</div>}
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${plan.color}15`, border: `1px solid ${plan.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                  <Icon size={20} color={plan.color} />
                </div>
                <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '20px', color: 'white', letterSpacing: '2px', marginBottom: '8px' }}>{plan.name}</h3>
                <div style={{ marginBottom: '20px' }}>
                  <span style={{ fontSize: 'clamp(28px, 5vw, 36px)', fontWeight: 900, color: 'white' }}>₹{price.toLocaleString('en-IN')}</span>
                  <span style={{ color: '#6b7280', fontSize: '12px', marginLeft: '6px' }}>/ {plan.period}</span>
                </div>
                <ul style={{ listStyle: 'none', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#d1d5db' }}>
                      <Check size={13} color={plan.color} style={{ flexShrink: 0 }} />{f}
                    </li>
                  ))}
                </ul>
                <button style={{ width: '100%', padding: '11px', borderRadius: '10px', fontWeight: 700, fontSize: '11px', letterSpacing: '2px', cursor: 'pointer', transition: 'all 0.3s', background: plan.popular ? 'linear-gradient(135deg, #FF0033, #cc0000)' : 'transparent', border: plan.popular ? 'none' : '1px solid rgba(255,0,51,0.4)', color: 'white' }}>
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
