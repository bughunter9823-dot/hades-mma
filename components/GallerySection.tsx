'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';

const items = [
  { id: 1, src: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&q=80', alt: 'MMA Fight', col: 2, row: 2 },
  { id: 2, src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', alt: 'Boxing', col: 1, row: 1 },
  { id: 3, src: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&q=80', alt: 'Kickboxing', col: 1, row: 1 },
  { id: 4, src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80', alt: 'Conditioning', col: 1, row: 1 },
  { id: 5, src: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80', alt: 'Wrestling', col: 1, row: 1 },
  { id: 6, src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', alt: 'Training', col: 2, row: 1 },
];

export function GallerySection() {
  const [selected, setSelected] = useState<typeof items[0] | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="gallery" style={{ padding: '96px 24px', background: '#030303' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            style={{ color: '#FF0033', fontWeight: 600, letterSpacing: '5px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '16px' }}>MEDIA</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(48px, 7vw, 90px)', color: 'white', lineHeight: 1 }}>
            THE <span style={{ background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>ARENA</span>
          </motion.h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: '200px', gap: '16px' }}>
          {items.map((item, i) => (
            <motion.div key={item.id}
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => setSelected(item)}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', gridColumn: `span ${item.col}`, gridRow: `span ${item.row}` }}>
              <Image src={item.src} alt={item.alt} fill
                style={{ objectFit: 'cover', transform: hovered === item.id ? 'scale(1.08)' : 'scale(1)', transition: 'transform 0.5s ease' }} />
              <div style={{ position: 'absolute', inset: 0, background: hovered === item.id ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0)', transition: 'background 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ZoomIn size={32} color="white" style={{ opacity: hovered === item.id ? 1 : 0, transition: 'opacity 0.3s' }} />
              </div>
              {/* Red border on hover */}
              <div style={{ position: 'absolute', inset: 0, borderRadius: '16px', border: hovered === item.id ? '1px solid rgba(255,0,51,0.4)' : '1px solid transparent', transition: 'border 0.3s', pointerEvents: 'none' }} />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,0.93)', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
              style={{ position: 'relative', maxWidth: '900px', width: '100%', borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,0,51,0.2)', boxShadow: '0 0 40px rgba(255,0,51,0.1)' }}>
              <Image src={selected.src} alt={selected.alt} width={900} height={600} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
              <button onClick={() => setSelected(null)}
                style={{ position: 'absolute', top: '16px', right: '16px', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,0,51,0.2)', border: '1px solid rgba(255,0,51,0.4)', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
