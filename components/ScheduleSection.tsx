'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Calendar, MapPin, Clock, Swords } from 'lucide-react';

const fights = [
  {
    id: 1, event: 'HADES PRO PROMOTION', date: 'August 15, 2025', time: '7:00 PM IST', venue: 'Nagpur Indoor Stadium',
    fighter1: { name: 'ARJUN SINGH', country: 'India', flag: '🇮🇳', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80', weight: 'Lightweight' },
    fighter2: { name: 'IVAN PETROV', country: 'Russia', flag: '🇷🇺', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80', weight: 'Lightweight' },
    featured: true,
  },
  {
    id: 2, event: 'HADES AMATEUR SERIES', date: 'September 5, 2025', time: '6:00 PM IST', venue: 'Hades MMA Arena, Nagpur',
    fighter1: { name: 'RAHUL D.', country: 'India', flag: '🇮🇳', img: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=200&q=80', weight: 'Welterweight' },
    fighter2: { name: 'CHEN WEI', country: 'China', flag: '🇨🇳', img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=200&q=80', weight: 'Welterweight' },
    featured: false,
  },
];

export function ScheduleSection() {
  return (
    <section id="schedule" style={{ padding: '96px 24px', background: '#030303' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '5px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '16px' }}>UPCOMING EVENTS</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(48px, 7vw, 90px)', color: 'white', lineHeight: 1 }}>
            FIGHT <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>NIGHT</span>
          </motion.h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {fights.map((fight, i) => (
            <motion.div key={fight.id}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              style={{ background: 'rgba(13,13,13,0.9)', backdropFilter: 'blur(20px)', borderRadius: '20px', overflow: 'hidden', border: fight.featured ? '1px solid rgba(255,0,51,0.25)' : '1px solid rgba(255,255,255,0.05)', boxShadow: fight.featured ? '0 0 30px rgba(255,0,51,0.06)' : 'none' }}>
              {fight.featured && (
                <div style={{ background: 'linear-gradient(90deg, rgba(255,0,51,0.85), rgba(180,0,30,0.85))', padding: '8px 24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'white', boxShadow: '0 0 6px white' }} />
                  <span style={{ color: 'white', fontSize: '11px', fontWeight: 700, letterSpacing: '4px' }}>MAIN EVENT</span>
                </div>
              )}
              <div style={{ padding: '40px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '32px', alignItems: 'center' }}>
                {[fight.fighter1, fight.fighter2].map((fighter, fi) => (
                  <div key={fighter.name} style={{ display: 'flex', flexDirection: 'column', alignItems: fi === 0 ? 'flex-start' : 'flex-end' }}>
                    <div style={{ position: 'relative', width: '96px', height: '96px', borderRadius: '50%', overflow: 'hidden', marginBottom: '16px', border: '2px solid rgba(255,0,51,0.4)', boxShadow: '0 0 16px rgba(255,0,51,0.2)' }}>
                      <Image src={fighter.img} alt={fighter.name} fill style={{ objectFit: 'cover' }} />
                    </div>
                    <span style={{ fontSize: '28px', marginBottom: '8px' }}>{fighter.flag}</span>
                    <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '24px', color: 'white', letterSpacing: '3px' }}>{fighter.name}</h3>
                    <p style={{ color: '#FF0033', fontSize: '13px' }}>{fighter.country}</p>
                    <p style={{ color: '#6b7280', fontSize: '11px', marginTop: '4px' }}>{fighter.weight}</p>
                  </div>
                ))}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <div style={{ position: 'relative' }}>
                    <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '72px', background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>VS</div>
                    <Swords style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', color: '#FF0033', opacity: 0.6 }} size={18} />
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '16px', color: 'white', letterSpacing: '3px', marginBottom: '12px' }}>{fight.event}</p>
                    {[{ icon: Calendar, text: fight.date }, { icon: Clock, text: fight.time }, { icon: MapPin, text: fight.venue }].map(({ icon: Icon, text }) => (
                      <div key={text} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#9ca3af', fontSize: '13px', marginBottom: '6px' }}>
                        <Icon size={13} color="#FF0033" /><span>{text}</span>
                      </div>
                    ))}
                  </div>
                  <button className="neon-btn" style={{ padding: '10px 24px', borderRadius: '10px', color: 'white', fontSize: '11px', fontWeight: 700, letterSpacing: '3px', border: 'none', cursor: 'pointer' }}>GET TICKETS</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
