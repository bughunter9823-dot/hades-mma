'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, GripHorizontal } from 'lucide-react';
import Image from 'next/image';

const CARDS = [
  { id: 1, plan: 'MONTHLY', price: '₹2,000', period: 'per month', src: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&q=80', alt: 'MMA Fighter' },
  { id: 2, plan: 'QUARTERLY', price: '₹5,000', period: 'per 3 months', src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', alt: 'Boxing' },
  { id: 3, plan: '6-MONTH', price: '₹8,000', period: 'per 6 months', src: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&q=80', alt: 'Kickboxing' },
  { id: 4, plan: 'YEARLY', price: '₹14,000', period: 'per year', src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80', alt: 'Conditioning' },
];

function DraggableCarousel() {
  const [current, setCurrent] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const autoRef = useRef<NodeJS.Timeout | null>(null);

  const resetAuto = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => setCurrent(p => (p + 1) % CARDS.length), 2000);
  }, []);

  useEffect(() => { resetAuto(); return () => { if (autoRef.current) clearInterval(autoRef.current); }; }, [resetAuto]);

  const goNext = useCallback(() => { setCurrent(p => (p + 1) % CARDS.length); resetAuto(); }, [resetAuto]);
  const goPrev = useCallback(() => { setCurrent(p => (p - 1 + CARDS.length) % CARDS.length); resetAuto(); }, [resetAuto]);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault(); setIsDragging(true);
    startXRef.current = e.clientX; lastXRef.current = e.clientX;
    lastTimeRef.current = Date.now(); velocityRef.current = 0;
    if (autoRef.current) clearInterval(autoRef.current);
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const now = Date.now(); const dt = now - lastTimeRef.current;
    if (dt > 0) velocityRef.current = (e.clientX - lastXRef.current) / dt;
    lastXRef.current = e.clientX; lastTimeRef.current = now;
    setDragX(e.clientX - startXRef.current);
  };
  const onMouseUp = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startXRef.current;
    if (diff < -40 || velocityRef.current < -0.3) goNext();
    else if (diff > 40 || velocityRef.current > 0.3) goPrev();
    setIsDragging(false); setDragX(0); resetAuto();
  };
  const onTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX; lastXRef.current = e.touches[0].clientX;
    lastTimeRef.current = Date.now(); velocityRef.current = 0; setIsDragging(true);
    if (autoRef.current) clearInterval(autoRef.current);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const now = Date.now(); const dt = now - lastTimeRef.current;
    if (dt > 0) velocityRef.current = (e.touches[0].clientX - lastXRef.current) / dt;
    lastXRef.current = e.touches[0].clientX; lastTimeRef.current = now;
    setDragX(e.touches[0].clientX - startXRef.current);
  };
  const onTouchEnd = () => {
    if (dragX < -40 || velocityRef.current < -0.3) goNext();
    else if (dragX > 40 || velocityRef.current > 0.3) goPrev();
    setIsDragging(false); setDragX(0); resetAuto();
  };

  return (
    <div onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp}
      onMouseLeave={() => { if (isDragging) { setIsDragging(false); setDragX(0); resetAuto(); } }}
      onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}
      style={{ position: 'relative', width: '280px', height: '400px', userSelect: 'none', cursor: isDragging ? 'grabbing' : 'grab' }}>
      {CARDS.map((card, index) => {
        const offset = (index - current + CARDS.length) % CARDS.length;
        const isActive = offset === 0; const isNext = offset === 1; const isPrev = offset === CARDS.length - 1;
        if (!isActive && !isNext && !isPrev) return null;
        return (
          <motion.div key={card.id}
            animate={{ x: isActive ? dragX : isNext ? 40 : -40, y: isActive ? 0 : 20, scale: isActive ? 1 : 0.88, zIndex: isActive ? 10 : 5, rotate: isActive ? dragX * 0.025 : isNext ? 4 : -4, opacity: isActive ? 1 : 0.5 }}
            transition={isDragging ? { type: 'tween', duration: 0 } : { type: 'spring', stiffness: 320, damping: 32 }}
            style={{ position: 'absolute', width: '260px', height: '360px', borderRadius: '20px', overflow: 'hidden', pointerEvents: 'none', boxShadow: isActive ? '0 0 20px rgba(255,0,51,0.2), 0 20px 40px rgba(0,0,0,0.7)' : '0 10px 30px rgba(0,0,0,0.4)', border: isActive ? '1px solid rgba(255,0,51,0.3)' : '1px solid rgba(255,255,255,0.04)' }}>
            <Image src={card.src} alt={card.alt} fill style={{ objectFit: 'cover' }} draggable={false} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,0.97) 35%, rgba(5,5,5,0.1) 100%)' }} />
            <div style={{ position: 'absolute', inset: 0, padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '16px', color: 'white', letterSpacing: '3px' }}>HADES</div>
                  <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '10px', color: '#FF0033', letterSpacing: '4px' }}>MMA</div>
                </div>
                <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'rgba(255,0,51,0.12)', border: '1px solid rgba(255,0,51,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#FF0033' }} />
                </div>
              </div>
              <div>
                {isActive && <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px', color: 'rgba(255,255,255,0.3)', fontSize: '9px', letterSpacing: '1px' }}><GripHorizontal size={10} /><span>DRAG TO EXPLORE</span></div>}
                <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '3px', color: '#FF0033', marginBottom: '4px' }}>ACCESS PASS</div>
                <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: '22px', color: 'white', letterSpacing: '2px', marginBottom: '2px' }}>{card.plan}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <span style={{ fontSize: '26px', fontWeight: 900, color: 'white' }}>{card.price}</span>
                  <span style={{ fontSize: '11px', color: '#9ca3af' }}>{card.period}</span>
                </div>
                <div style={{ display: 'flex', gap: '5px', marginTop: '12px' }}>
                  {CARDS.map((_, i) => <div key={i} style={{ width: i === current ? '16px' : '5px', height: '5px', borderRadius: '3px', background: i === current ? '#FF0033' : 'rgba(255,255,255,0.18)', transition: 'all 0.3s' }} />)}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function GridBeamBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId: number;
    const beams = Array.from({ length: 4 }, () => ({
      x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
      dx: (Math.random() - 0.5) * 0.3, dy: (Math.random() - 0.5) * 0.3,
      color: ['#FF0033', '#cc0000', '#ff4466'][Math.floor(Math.random() * 3)],
    }));
    const draw = () => {
      canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(255,0,51,0.025)'; ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 0; y < canvas.height; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
      beams.forEach(b => {
        b.x += b.dx; b.y += b.dy;
        if (b.x < 0 || b.x > canvas.width) b.dx *= -1;
        if (b.y < 0 || b.y > canvas.height) b.dy *= -1;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, 150);
        g.addColorStop(0, b.color + '12'); g.addColorStop(1, 'transparent');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, 150, 0, Math.PI * 2); ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />;
}

export function HeroSection({ onJoinClick }: { onJoinClick: () => void }) {
  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#050505' }}>
      <GridBeamBg />
      <div style={{ position: 'absolute', top: '20%', left: '5%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,0,51,0.04), transparent)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1280px', margin: '0 auto', padding: '0 20px', width: '100%' }}>
        {/* RESPONSIVE GRID */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: '40px',
          alignItems: 'center',
          minHeight: '100vh',
          paddingTop: '120px',
          paddingBottom: '60px',
        }}>
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ height: '1px', width: '32px', background: '#FF0033', flexShrink: 0 }} />
              <span style={{ color: '#FF0033', fontSize: '9px', fontWeight: 700, letterSpacing: '3px' }}>NAGPUR&apos;S NO.1 MMA PROMOTION</span>
            </div>

            <h1 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', lineHeight: 1, marginBottom: '20px' }}>
              <span style={{ display: 'block', fontSize: 'clamp(42px, 8vw, 80px)', color: 'white', letterSpacing: '3px' }}>FIGHTERS</span>
              <span style={{ display: 'block', fontSize: 'clamp(42px, 8vw, 80px)', background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '3px', whiteSpace: 'nowrap' }}>MANUFACTURER.</span>
            </h1>

            <p style={{ color: '#9ca3af', fontSize: 'clamp(14px, 2vw, 17px)', maxWidth: '440px', marginBottom: '32px', lineHeight: 1.7 }}>
              Nagpur&apos;s Elite MMA Academy. We don&apos;t just train fighters —{' '}
              <span style={{ color: '#FF0033', fontWeight: 600 }}>we forge champions.</span> Train. Fight. Dominate.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <motion.button onClick={onJoinClick} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '10px', background: 'linear-gradient(135deg, #FF0033, #cc0000)', boxShadow: '0 0 20px rgba(255,0,51,0.35)', color: 'white', fontWeight: 700, letterSpacing: '2px', fontSize: '12px', border: 'none', cursor: 'pointer' }}>
                JOIN THE SQUAD <ArrowRight size={15} />
              </motion.button>
              <motion.a href="#gallery" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{ display: 'flex', alignItems: 'center', padding: '12px 24px', borderRadius: '10px', color: 'rgba(255,255,255,0.8)', fontWeight: 700, letterSpacing: '2px', fontSize: '12px', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)', cursor: 'pointer' }}>
                WATCH FIGHTS
              </motion.a>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '40px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              {[{ value: '500+', label: 'FIGHTERS' }, { value: '50+', label: 'EVENTS' }, { value: '10+', label: 'YEARS' }].map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 'clamp(28px, 5vw, 42px)', background: 'linear-gradient(135deg, #FF0033, #ff4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.value}</div>
                  <div style={{ color: '#6b7280', fontSize: '9px', letterSpacing: '2px', marginTop: '2px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Carousel (hidden on small mobile) */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '20px' }}>
            <DraggableCarousel />
          </motion.div>
        </div>
      </div>

      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: '#6b7280' }}>
        <span style={{ fontSize: '8px', letterSpacing: '3px' }}>SCROLL</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
}
