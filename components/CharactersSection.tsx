'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { characters } from '@/data/characters';

/* ─── Per-character theme tokens ─────────────────────────────── */
const themeMap: Record<string, {
  accent: string;       // Tailwind text colour
  glow: string;         // inline rgba for drop-shadow
  border: string;       // Tailwind border colour
  badge: string;        // bg + text for role badge
  gradient: string;     // card left-border gradient (inline style)
}> = {
  red: { accent: 'text-red-600', glow: '220,38,38', border: 'border-red-800/40', badge: 'bg-red-900/40 text-red-500', gradient: '#331111, #ef1111' },
  yellow: { accent: 'text-yellow-400', glow: '202,138,4', border: 'border-yellow-800/40', badge: 'bg-yellow-900/40 text-yellow-300', gradient: '#713f12, #eab308' },
  steel: { accent: 'text-slate-300', glow: '100,116,139', border: 'border-slate-600/40', badge: 'bg-slate-800/60 text-slate-300', gradient: '#1e293b, #94a3b8' },
  green: { accent: 'text-emerald-400', glow: '16,185,129', border: 'border-emerald-800/40', badge: 'bg-emerald-900/40 text-emerald-300', gradient: '#064e3b, #34d399' },
  amber: { accent: 'text-amber-400', glow: '217,119,6', border: 'border-amber-800/40', badge: 'bg-amber-900/40 text-amber-300', gradient: '#78350f, #f59e0b' },
  crimson: { accent: 'text-rose-400', glow: '225,29,72', border: 'border-rose-800/40', badge: 'bg-rose-900/40 text-rose-300', gradient: '#881337, #fb7185' },
  cyan: { accent: 'text-cyan-400', glow: '6,182,212', border: 'border-cyan-800/40', badge: 'bg-cyan-900/40 text-cyan-300', gradient: '#164e63, #22d3ee' },
  gold: { accent: 'text-yellow-300', glow: '161,134,0', border: 'border-yellow-700/40', badge: 'bg-yellow-800/40 text-yellow-200', gradient: '#713f12, #fde047' },
  ivory: { accent: 'text-neutral-300', glow: '163,163,163', border: 'border-neutral-600/40', badge: 'bg-neutral-800/60 text-neutral-300', gradient: '#292524, #d4d4d4' },
  obsidian: { accent: 'text-zinc-300', glow: '82,82,91', border: 'border-zinc-700/40', badge: 'bg-zinc-900/60 text-zinc-300', gradient: '#27272a, #71717a' },
  rose: { accent: 'text-rose-300', glow: '244,63,94', border: 'border-rose-700/40', badge: 'bg-rose-900/40 text-rose-200', gradient: '#881337, #fda4af' },
};

const getTheme = (key: string) => themeMap[key] ?? themeMap['amber'];

/* ─── Animation variants ─────────────────────────────────────── */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const slideVariants: any = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80, filter: 'blur(6px)' }),
  center: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: 'easeOut' } },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80, filter: 'blur(6px)', transition: { duration: 0.4, ease: 'easeIn' } }),
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const imageVariants: any = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60, scale: 0.96 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.65, ease: 'easeOut' } },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60, scale: 0.96, transition: { duration: 0.4, ease: 'easeIn' } }),
};

export default function CharactersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);

  /* mobile detection */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* Desktop: change character on scroll */
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || isTransitioning || window.innerWidth < 768) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = -rect.top / (rect.height - window.innerHeight);
      const newIdx = Math.min(Math.max(0, Math.floor(progress * characters.length)), characters.length - 1);
      if (newIdx !== activeIndex) {
        setDirection(newIdx > activeIndex ? 1 : -1);
        setIsTransitioning(true);
        setActiveIndex(newIdx);
        setTimeout(() => setIsTransitioning(false), 650);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeIndex, isTransitioning]);

  /* Mobile: swipe */
  const navigate = (newIdx: number) => {
    if (newIdx === activeIndex || isTransitioning) return;
    setDirection(newIdx > activeIndex ? 1 : -1);
    setIsTransitioning(true);
    setActiveIndex(newIdx);
    setTimeout(() => setIsTransitioning(false), 650);
  };

  const character = characters[activeIndex];
  const theme = getTheme(character.theme);

  return (
    <section
      id="characters"
      ref={sectionRef}
      className="relative bg-[#050505]"
      style={{ height: isMobile ? 'auto' : `${characters.length * 110}vh` }}
    >
      {/* ── Section heading (outside sticky, visible once) ── */}
      <div className="relative z-10 text-center pt-8 pb-2 px-4">
        <motion.p
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-amber-600/70 text-xs uppercase tracking-[0.4em] font-semibold mb-1"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          The Cast
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-white/90"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Characters
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center mt-2 max-w-xs mx-auto"
        >
          <div className="h-px flex-1 bg-gradient-to-l from-amber-700 to-transparent" />
          <span className="text-amber-700 text-xl mx-2">◈</span>
          <div className="h-px flex-1 bg-gradient-to-r from-amber-700 to-transparent" />
        </motion.div>
      </div>

      {/* ── Sticky stage ── */}
      <div
        className={`${isMobile ? 'relative' : 'sticky top-0'} h-screen overflow-hidden flex flex-col`}
        onTouchStart={e => { touchStartX.current = e.changedTouches[0].screenX; }}
        onTouchEnd={e => {
          const diff = touchStartX.current - e.changedTouches[0].screenX;
          if (Math.abs(diff) < 40) return;
          if (diff > 0 && activeIndex < characters.length - 1) navigate(activeIndex + 1);
          if (diff < 0 && activeIndex > 0) navigate(activeIndex - 1);
        }}
      >
        {/* Ambient glow tied to character theme */}
        <div
          className="pointer-events-none absolute inset-0 transition-all duration-1000 z-0"
          style={{
            background: `radial-gradient(ellipse 60% 60% at 70% 50%, rgba(${theme.glow},0.12) 0%, transparent 70%)`,
          }}
        />
        {/* Subtle grid overlay */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.3) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

        {/* ── Main character stage ── */}
        <div className="flex-1 flex flex-col md:flex-row items-stretch relative z-10">

          {/* ─── LEFT: Info panel ─── */}
          <div className="w-full md:w-[45%] lg:w-[40%] flex items-center justify-center px-4 md:pl-10 lg:pl-16 md:pr-4 pt-4 md:pt-0">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={character.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full max-w-lg"
              >
                {/* Card */}
                <div
                  className={`relative rounded-2xl overflow-hidden border ${theme.border} bg-white/[0.03] backdrop-blur-xl shadow-2xl`}
                  style={{ boxShadow: `0 0 60px rgba(${theme.glow},0.15), inset 0 1px 0 rgba(255,255,255,0.05)` }}
                >
                  {/* Left accent bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                    style={{ background: `linear-gradient(to bottom, ${theme.gradient})` }}
                  />

                  {/* Character number */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border border-white/10 bg-black/40 text-white/40" style={{ fontFamily: 'var(--font-heading)' }}>
                    {String(activeIndex + 1).padStart(2, '0')}
                  </div>

                  <div className="p-6 md:p-8 pl-7 md:pl-9">
                    {/* Role badge */}
                    <span className={`inline-block text-[10px] uppercase tracking-[0.2em] font-bold px-2.5 py-1 rounded-full mb-3 ${theme.badge}`} style={{ fontFamily: 'var(--font-body)' }}>
                      {character.role}
                    </span>

                    {/* Name */}
                    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-1 ${theme.accent}`} style={{ fontFamily: 'var(--font-heading)', textShadow: `0 0 30px rgba(${theme.glow},0.5)` }}>
                      {character.name}
                    </h2>

                    {/* Title */}
                    <p className="text-white/50 text-sm md:text-base italic md:mb-5" style={{ fontFamily: 'var(--font-heading-alt)' }}>
                      &ldquo;{character.title}&rdquo;
                    </p>

                    {/* Divider */}
                    <div className="flex items-center md:mb-5">
                      <span className={`text-lg ${theme.accent}`}>✦</span>
                      <div className="h-[0.8px] flex-1 mb-[1.5px]" style={{ background: `linear-gradient(to right, rgba(${theme.glow},1), transparent)` }} />
                    </div>

                    {/* Stat grid */}
                    <div className="grid grid-cols-2 gap-3 mb-2 md:mb-5">
                      {[
                        { label: 'Nature', value: character.nature },
                        { label: 'Power', value: character.powerType },
                      ].map(stat => (
                        <div key={stat.label} className="bg-black/30 rounded-xl p-3 border border-white/[0.06]">
                          <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1" style={{ fontFamily: 'var(--font-body)' }}>{stat.label}</p>
                          <p className={`text-xs md:text-sm font-semibold ${theme.accent}`} style={{ fontFamily: 'var(--font-body)' }}>{stat.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-white/60 text-xs md:text-sm leading-relaxed border-l-2 pl-3"
                      style={{ fontFamily: 'var(--font-body)', borderColor: `rgba(${theme.glow},0.5)` }}>
                      {character.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ─── RIGHT: Character art ─── */}
          <div className="flex-1 flex items-end md:items-end justify-center md:justify-end relative overflow-hidden">
            {/* Art glow */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full blur-3xl transition-all duration-1000 z-0"
              style={{ background: `rgba(${theme.glow},0.2)` }}
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={character.id}
                custom={direction}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative z-10 h-[55vh] md:h-[82vh] flex items-end"
              >
                <img
                  src={character.image}
                  alt={character.name}
                  className="h-full object-contain object-bottom select-none"
                  style={{
                    filter: `drop-shadow(0 0 40px rgba(${theme.glow},0.55)) drop-shadow(0 20px 40px rgba(0,0,0,0.8))`,
                  }}
                  draggable={false}
                />
                {/* bottom fade */}
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Bottom navigation bar ── */}
        <div className="flex-shrink-0 flex flex-col items-center gap-3 pb-6 relative z-20">
          {/* Dot indicators */}
          <div className="flex items-center gap-2">
            {characters.map((_, i) => (
              <button
                key={i}
                onClick={() => navigate(i)}
                aria-label={`View character ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${i === activeIndex ? 'w-10 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>

          {/* Mobile nav arrows */}
          {isMobile && (
            <div className="flex items-center gap-6">
              <button
                onClick={() => navigate(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center disabled:opacity-20 hover:bg-white/10 active:scale-95 transition-all"
                aria-label="Previous character"
              >
                <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="text-white/30 text-xs uppercase tracking-widest" style={{ fontFamily: 'var(--font-body)' }}>
                Swipe to Explore
              </span>
              <button
                onClick={() => navigate(activeIndex + 1)}
                disabled={activeIndex === characters.length - 1}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center disabled:opacity-20 hover:bg-white/10 active:scale-95 transition-all"
                aria-label="Next character"
              >
                <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}

          {!isMobile && (
            <p className="text-white/20 text-[10px] uppercase tracking-[0.3em]" style={{ fontFamily: 'var(--font-body)' }}>
              Scroll to Explore
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
