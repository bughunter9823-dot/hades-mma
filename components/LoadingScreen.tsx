'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(() => setVisible(false), 400); return 100; }
        return p + Math.random() * 18;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: '#050505',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: '32px',
          }}
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Image src="/logo.svg" alt="Hades MMA" width={200} height={80} style={{ height: '80px', width: 'auto', filter: 'drop-shadow(0 0 20px rgba(255,0,51,0.5))' }} />
          </motion.div>

          {/* Progress bar */}
          <div style={{ width: '200px' }}>
            <div style={{ height: '2px', background: 'rgba(255,255,255,0.08)', borderRadius: '1px', overflow: 'hidden' }}>
              <motion.div
                style={{ height: '100%', background: '#FF0033', borderRadius: '1px', boxShadow: '0 0 8px rgba(255,0,51,0.6)' }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
              <span style={{ fontSize: '9px', letterSpacing: '3px', color: '#6b7280' }}>LOADING</span>
              <span style={{ fontSize: '9px', letterSpacing: '2px', color: '#FF0033' }}>{Math.min(Math.round(progress), 100)}%</span>
            </div>
          </div>

          {/* Tagline */}
          <motion.p
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ fontSize: '10px', letterSpacing: '5px', color: '#6b7280', textTransform: 'uppercase' }}
          >
            Train. Fight. Dominate.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
