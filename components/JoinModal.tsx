'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Mail, ChevronDown, Shield } from 'lucide-react';

interface Props { isOpen: boolean; onClose: () => void; }

const interests = ['MMA (Mixed Martial Arts)', 'BJJ (Brazilian Jiu-Jitsu)', 'Boxing', 'Muay Thai / Kickboxing', 'Wrestling', 'Strength & Conditioning', 'Kids MMA'];

export function JoinModal({ isOpen, onClose }: Props) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', interest: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', interest: '' }); }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={handleClose}
          style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(16px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.88, opacity: 0, y: 40 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            onClick={e => e.stopPropagation()}
            style={{ width: '100%', maxWidth: '460px', background: '#0a0a0a', border: '1px solid rgba(255,0,51,0.25)', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 0 80px rgba(255,0,51,0.15), 0 40px 80px rgba(0,0,0,0.9)' }}
          >
            {/* Header */}
            <div style={{ background: 'linear-gradient(135deg, rgba(255,0,51,0.12), rgba(100,0,20,0.08))', borderBottom: '1px solid rgba(255,0,51,0.12)', padding: '28px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ color: '#FF0033', fontSize: '10px', fontWeight: 700, letterSpacing: '4px', marginBottom: '6px' }}>QUERY FORM</p>
                <h2 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '30px', color: 'white', letterSpacing: '3px', lineHeight: 1 }}>JOIN THE SQUAD</h2>
              </div>
              <button onClick={handleClose}
                style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,0,51,0.4)'; (e.currentTarget as HTMLButtonElement).style.color = '#FF0033'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLButtonElement).style.color = '#9ca3af'; }}>
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: '32px' }}>
              {!submitted ? (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[
                    { icon: User, placeholder: 'Full Name', key: 'name', type: 'text' },
                    { icon: Phone, placeholder: 'Phone Number', key: 'phone', type: 'tel' },
                    { icon: Mail, placeholder: 'Email Address', key: 'email', type: 'email' },
                  ].map(field => {
                    const Icon = field.icon;
                    return (
                      <div key={field.key} style={{ position: 'relative' }}>
                        <Icon size={15} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', pointerEvents: 'none' }} />
                        <input type={field.type} placeholder={field.placeholder} required
                          value={form[field.key as keyof typeof form]}
                          onChange={e => setForm(p => ({ ...p, [field.key]: e.target.value }))}
                          style={{ width: '100%', padding: '13px 16px 13px 42px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', color: 'white', fontSize: '14px', outline: 'none', fontFamily: 'Inter, sans-serif', transition: 'border-color 0.2s, box-shadow 0.2s' }}
                          onFocus={e => { e.currentTarget.style.borderColor = 'rgba(255,0,51,0.4)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,0,51,0.08)'; }}
                          onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.boxShadow = 'none'; }}
                        />
                      </div>
                    );
                  })}

                  <div style={{ position: 'relative' }}>
                    <select required value={form.interest} onChange={e => setForm(p => ({ ...p, interest: e.target.value }))}
                      style={{ width: '100%', padding: '13px 42px 13px 16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', color: form.interest ? 'white' : '#6b7280', fontSize: '14px', outline: 'none', appearance: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
                      onFocus={e => { e.currentTarget.style.borderColor = 'rgba(255,0,51,0.4)'; }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}>
                      <option value="" disabled style={{ background: '#0a0a0a' }}>Select Training Interest</option>
                      {interests.map(i => <option key={i} value={i} style={{ background: '#0a0a0a', color: 'white' }}>{i}</option>)}
                    </select>
                    <ChevronDown size={15} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', pointerEvents: 'none' }} />
                  </div>

                  <motion.button type="submit" disabled={loading}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    style={{ width: '100%', padding: '15px', borderRadius: '12px', background: 'linear-gradient(135deg, #FF0033, #cc0000)', boxShadow: '0 0 20px rgba(255,0,51,0.3)', color: 'white', fontWeight: 700, letterSpacing: '3px', fontSize: '13px', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '8px', opacity: loading ? 0.8 : 1, transition: 'box-shadow 0.3s' }}
                    onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 35px rgba(255,0,51,0.5)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(255,0,51,0.3)'; }}
                  >
                    {loading ? (
                      <><div style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> SUBMITTING...</>
                    ) : 'SUBMIT QUERY'}
                  </motion.button>
                </form>
              ) : (
                /* ACCESS GRANTED screen */
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '24px 0' }}>
                  {/* Animated badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                    style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,0,51,0.1)', border: '2px solid #FF0033', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', boxShadow: '0 0 30px rgba(255,0,51,0.3)', animation: 'pulse-red 2s infinite' }}
                  >
                    <Shield size={36} color="#FF0033" />
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <p style={{ color: '#FF0033', fontSize: '10px', fontWeight: 700, letterSpacing: '5px', marginBottom: '8px' }}>ACCESS GRANTED</p>
                    <h3 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '32px', color: 'white', letterSpacing: '3px', marginBottom: '16px' }}>WELCOME TO THE ARENA</h3>

                    {/* Checklist */}
                    <div style={{ background: 'rgba(255,0,51,0.05)', border: '1px solid rgba(255,0,51,0.15)', borderRadius: '12px', padding: '20px', marginBottom: '24px', textAlign: 'left' }}>
                      {[
                        `Query received for ${form.name}`,
                        'Team will contact within 24hrs',
                        `Interest: ${form.interest || 'MMA Training'}`,
                        'Welcome to Hades MMA family',
                      ].map((item, i) => (
                        <motion.div key={item} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.1 }}
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: i < 3 ? '12px' : '0' }}>
                          <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: 'rgba(255,0,51,0.15)', border: '1px solid rgba(255,0,51,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                              <polyline points="2 6 5 9 10 3" stroke="#FF0033" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                          <span style={{ fontSize: '13px', color: '#d1d5db' }}>{item}</span>
                        </motion.div>
                      ))}
                    </div>

                    <button onClick={handleClose}
                      style={{ padding: '12px 32px', borderRadius: '10px', background: 'linear-gradient(135deg, #FF0033, #cc0000)', color: 'white', fontWeight: 700, letterSpacing: '3px', fontSize: '12px', border: 'none', cursor: 'pointer', boxShadow: '0 0 16px rgba(255,0,51,0.3)' }}>
                      ENTER THE ARENA
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
