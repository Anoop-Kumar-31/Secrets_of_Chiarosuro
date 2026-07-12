'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Data ──────────────────────────────────────────────────── */
const heroImages = [
  '/images/hero/Hero_1.png',
  '/images/hero/Hero_2.png',
  '/images/hero/Hero_3.png',
];

const PLATFORMS = [
  {
    name: 'Royal Road',
    href: 'https://www.royalroad.com/fiction/125859/the-secrets-of-chiaroscuro-the-fated-heir-of-shadows',
    logo: 'https://www.royalroad.com/icons/android-chrome-192x192.png',
  },
  {
    name: 'Wattpad',
    href: 'https://www.wattpad.com/story/395006077-the-secrets-of-chiaroscuro-the-fated-heir-of',
    logo: 'https://cdn-icons-png.flaticon.com/512/3670/3670197.png',
  },
];

/* ─── Mystic symbols: Sanskrit + Norse + Occult ─────────────── */
const SYMBOLS = [
  'ॐ', 'ꣻ', '᳐', 'ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ',
  'ᚹ', 'ᚺ', 'ᚾ', 'ᛏ', 'ᛒ', '◈', '✦', '⟡', '⊕', '⌬', '☽', '✧',
];

interface Particle { id: number; symbol: string; left: number; size: number; delay: number; duration: number; opacity: number; }

function createParticles(n: number): Particle[] {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    left: Math.random() * 100,
    size: 11 + Math.random() * 14,
    delay: Math.random() * 12,
    duration: 14 + Math.random() * 16,
    opacity: 0.07 + Math.random() * 0.13,
  }));
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DELAYS = [0.15, 0.28, 0.4, 0.5, 0.62, 0.74, 0.86] as const;

/* ─── Component ─────────────────────────────────────────────── */
export default function HeroSection() {
  const [slide, setSlide] = useState(0);
  const [dir, setDir] = useState(1);
  const [busy, setBusy] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => { setParticles(createParticles(20)); }, []);

  const goTo = (next: number) => {
    if (busy || next === slide) return;
    setDir(next > slide ? 1 : -1);
    setBusy(true);
    setSlide(next);
    setTimeout(() => setBusy(false), 800);
  };

  const advance = () => goTo((slide + 1) % heroImages.length);
  const retreat = () => goTo((slide - 1 + heroImages.length) % heroImages.length);

  useEffect(() => {
    timerRef.current = setInterval(advance, 6500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slide]);

  const imgEnter = { opacity: 0, scale: 1.04, x: dir * 40 };
  const imgCenter = { opacity: 1, scale: 1, x: 0 };
  const imgExit = { opacity: 0, scale: 0.97, x: dir * -40 };

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden flex"
      style={{ background: '#08060e' }}
    >
      {/* ══ ABSOLUTE BG: blurred atmosphere ════════════════════ */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden>
        {heroImages.map((src, i) => (
          <div
            key={`bg-${i}`}
            className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
            style={{ opacity: i === slide ? 1 : 0 }}
          >
            <Image
              src={src} alt="" fill
              className="object-cover"
              style={{ filter: 'blur(22px) brightness(0.18) saturate(0.45)', transform: 'scale(1.15)' }}
              quality={25}
              priority={i === 0}
            />
          </div>
        ))}
        {/* Dark vignette */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 10%, rgba(8,6,14,0.85) 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #08060e 0%, transparent 35%, #08060e 100%)' }} />
        {/* Left gradient to keep text readable */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(8,6,14,0.75) 0%, transparent 55%)' }} />
        {/* Crimson ambient glow at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-40" style={{ background: 'linear-gradient(to top, rgba(80,0,0,0.3), transparent)' }} />
      </div>

      {/* ══ ABSOLUTE: floating mystic particles ════════════════ */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none" aria-hidden>
        {particles.map(p => (
          <span
            key={p.id}
            className="absolute bottom-[-2rem] select-none"
            style={{
              left: `${p.left}%`,
              fontSize: `${p.size}px`,
              color: `rgba(180,130,40,${p.opacity})`,
              animationName: 'mysticFloat',
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              animationFillMode: 'both',
            }}
          >
            {p.symbol}
          </span>
        ))}
      </div>

      {/* ══════════════════════════════════════════════════════════
          TWO-COLUMN FLEX ROW  (both columns sit on top of the BG)
      ══════════════════════════════════════════════════════════ */}
      <div className="relative z-10 flex w-full h-full">

        {/* ── LEFT COLUMN: Info / text ───────────────────────── */}
        <div
          className="flex flex-col justify-center h-full"
          style={{
            width: '48%',
            paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
            paddingRight: '2rem',
            flexShrink: 0,
          }}
        >
          {/* Genre tag */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: DELAYS[0], ease: 'easeOut' }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-6" style={{ background: '#8b0000' }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 700, color: 'rgba(220,60,60,0.75)' }}>
              Dark Urban Fantasy · Seasons I &amp; II
            </span>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: DELAYS[1], ease: 'easeOut' }}
            className="mb-5"
          >
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.3rem, 2.2vw, 2rem)', fontWeight: 300, letterSpacing: '0.14em', color: 'rgba(229,229,229,0.5)', lineHeight: 1, marginBottom: '0.3rem' }}>
              The Secrets of
            </h1>
            <h1
              className="hero-text"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.6rem, 5vw, 5.5rem)', fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.01em' }}
            >
              CHIAROSCURO
            </h1>
          </motion.div>

          {/* Amber divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: DELAYS[2], ease: 'easeOut' }}
            className="flex items-center mb-4 origin-left"
          >
            <div className="h-[2px] w-full flex-1 bg-linear-to-l from-red-700 to-transparent" /><span className='text-red-700 text-3xl'>◈</span>
            <div className="h-[2px] w-full flex-1 bg-linear-to-r from-red-700 to-transparent" />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: DELAYS[3], ease: 'easeOut' }}
            style={{ fontFamily: 'var(--font-heading-alt)', fontStyle: 'italic', fontSize: 'clamp(0.82rem, 1.3vw, 1.05rem)', color: 'rgba(229,229,229,0.6)', marginBottom: '0.6rem' }}
          >
            The Fated Heir of{' '}
            <span style={{ fontFamily: 'var(--font-heading)', fontStyle: 'normal', fontWeight: 700, color: '#6b7280', textShadow: '0 0 16px rgba(107,114,128,0.5)' }}>Shadows</span>
            {' '}and{' '}
            <span style={{ fontFamily: 'var(--font-heading)', fontStyle: 'normal', fontWeight: 700, color: '#f59e0b', textShadow: '0 0 16px rgba(245,158,11,0.5)' }}>Light</span>
          </motion.p>

          {/* Lore */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: DELAYS[4], ease: 'easeOut' }}
            style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(0.7rem, 1vw, 0.88rem)', color: 'rgba(229,229,229,0.38)', lineHeight: 1.85, borderLeft: '2px solid rgba(139,0,0,0.4)', paddingLeft: '0.75rem', maxWidth: '24rem', marginBottom: '1.75rem' }}
          >
            In a world where supernatural royalty reigns beneath the veil of human ignorance,
            destiny draws an unlikely alliance. When light meets shadow, love defies ancient law,
            and betrayal echoes through eternity.
          </motion.p>

          {/* Platform links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: DELAYS[5], ease: 'easeOut' }}
            className="flex items-center gap-3 flex-wrap mb-4"
          >
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(229,229,229,0.22)', fontWeight: 600 }}>Read on:</span>
            {PLATFORMS.map(p => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 transition-all duration-300"
                style={{ padding: '0.38rem 0.8rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(180,100,0,0.45)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; }}
              >
                <img src={p.logo} alt={p.name} style={{ width: '17px', height: '17px', borderRadius: '3px' }} />
                <span className="group-hover:text-amber-400 transition-colors duration-300" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem', fontWeight: 600, color: 'rgba(229,229,229,0.5)' }}>
                  {p.name}
                </span>
              </a>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: DELAYS[6], ease: 'easeOut' }}
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={() => document.getElementById('characters')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ fontFamily: 'var(--font-heading)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#fff', padding: '0.55rem 1.4rem', borderRadius: '0.5rem', border: '1px solid rgba(139,0,0,0.65)', background: 'linear-gradient(135deg,rgba(139,0,0,0.45),rgba(220,38,38,0.2))', boxShadow: '0 0 16px rgba(139,0,0,0.22)', cursor: 'pointer', transition: 'box-shadow 0.3s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 0 28px rgba(220,38,38,0.4)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 0 16px rgba(139,0,0,0.22)'; }}
            >
              Explore World
            </button>
            <button
              onClick={() => document.getElementById('feedback')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ fontFamily: 'var(--font-heading)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b', padding: '0.55rem 1.4rem', borderRadius: '0.5rem', border: '1px solid rgba(180,100,0,0.45)', background: 'rgba(120,53,15,0.18)', boxShadow: '0 0 16px rgba(217,119,6,0.12)', cursor: 'pointer', transition: 'box-shadow 0.3s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 0 26px rgba(245,158,11,0.35)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 0 16px rgba(217,119,6,0.12)'; }}
            >
              Send a Message
            </button>
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN: Image slider ─────────────────────── */}
        <div className="relative flex flex-col" style={{ flex: 1 }}>
          {/* Slide image */}
          <div className="relative flex-1 overflow-hidden shadow-2xl">
            <div
              className="absolute inset-0 pointer-events-none z-1"
              style={{
                background: [
                  /* Radial centre-clear vignette */
                  'radial-gradient(ellipse 85% 80% at 50% 50%, transparent 35%, rgba(8,6,14,0.55) 75%, rgba(8,6,14,0.92) 100%)',
                  /* Extra edge burns */
                  'linear-gradient(to top,    rgba(8,6,14,0.85) 0%, transparent 30%)',
                  'linear-gradient(to bottom, rgba(8,6,14,0.72) 0%, transparent 28%)',
                  'linear-gradient(to right,  rgba(8,6,14,0.80) 0%, transparent 22%)',
                  'linear-gradient(to left,   rgba(8,6,14,0.45) 0%, transparent 18%)',
                ].join(', '),
              }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={slide}
                initial={imgEnter}
                animate={{ ...imgCenter, transition: { duration: 0.85, ease: EASE } }}
                exit={{ ...imgExit, transition: { duration: 0.5, ease: 'easeIn' as const } }}
                className="absolute inset-0"
              >
                <Image
                  src={heroImages[slide]}
                  alt={`The Secrets of Chiaroscuro — Scene ${slide + 1}`}
                  fill
                  className="object-contain object-center"
                  priority={slide === 0}
                  quality={90}
                  style={{ filter: 'drop-shadow(0 0 50px rgba(180,30,30,0.3)) drop-shadow(0 20px 40px rgba(0,0,0,0.9))' }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide controls: dots + counter + arrows */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-full px-6 pb-5 pt-2 z-10" style={{ height: '52px', flexShrink: 0 }}>
            {/* Prev arrow */}
            <button
              onClick={retreat}
              aria-label="Previous slide"
              className="absolute left-2 flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300"
              style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >
              <svg className="w-3.5 h-3.5" style={{ color: 'rgba(255,255,255,0.5)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots + counter */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10">
              <div className="flex items-center gap-2">
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Slide ${i + 1}`}
                    style={{ borderRadius: '999px', height: '7px', width: i === slide ? '2rem' : '7px', background: i === slide ? '#dc2626' : 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', transition: 'all 0.35s ease', padding: 0 }}
                  />
                ))}
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.18)', textTransform: 'uppercase' }}>
                {String(slide + 1).padStart(2, '0')} / {String(heroImages.length).padStart(2, '0')}
              </p>
            </div>

            {/* Next arrow */}
            <button
              onClick={advance}
              aria-label="Next slide"
              className="absolute right-2 flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300"
              style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >
              <svg className="w-3.5 h-3.5" style={{ color: 'rgba(255,255,255,0.5)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ══ MOBILE: stack vertically (hide right column, full-width text) ══ */}
      <style>{`
        @media (max-width: 767px) {
          #hero > div.relative.z-10 { flex-direction: column; }
          #hero > div.relative.z-10 > div:first-child {
            width: 100% !important;
            padding-left: 1.25rem !important;
            padding-right: 1.25rem !important;
            padding-top: 5rem;
            flex: 1;
          }
          #hero > div.relative.z-10 > div:last-child {
            height: 45vh;
            flex: none;
          }
        }
      `}</style>
    </section>
  );
}
