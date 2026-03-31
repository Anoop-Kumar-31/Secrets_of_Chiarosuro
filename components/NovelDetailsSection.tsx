'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { novelDetails } from '@/data/novelDetails';

const statItems = [
  {
    label: 'Status',
    getValue: () => novelDetails.metadata.status,
    color: novelDetails.metadata.status === 'Ongoing' ? '#22c55e' : '#60a5fa',
    icon: '◈',
  },
  {
    label: 'Chapters',
    getValue: () => `${novelDetails.metadata.chapters}+`,
    color: '#d97706',
    icon: '⊞',
  },
  {
    label: 'Rating',
    getValue: () => `${novelDetails.metadata.rating} ★`,
    color: '#f59e0b',
    icon: '✦',
  },
  {
    label: 'Views',
    getValue: () => novelDetails.metadata.views,
    color: '#eab308',
    icon: '◉',
  },
  {
    label: 'Published',
    getValue: () => novelDetails.metadata.published,
    color: '#e5e5e5',
    icon: '⌚',
  },
  {
    label: 'Seasons',
    getValue: () => `${novelDetails.metadata.seasons ?? 1}`,
    color: '#c084fc',
    icon: '⧖',
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const containerVariants: any = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fadeUp: any = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fadeIn: any = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: 'easeOut' } },
};

export default function NovelDetailsSection() {
  return (
    <section
      id="details"
      className="relative min-h-screen flex flex-col overflow-hidden bg-[#050505] py-5"
    >
      {/* ── Ambient background ── */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-amber-900/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[20rem] h-[20rem] rounded-full bg-indigo-900/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[url('/images/POSTER.png')] bg-cover bg-center opacity-[0.04]" />
      </div>

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center pt-6 pb-2 px-4 flex-shrink-0"
      >
        <p className="text-amber-600/70 text-xs uppercase tracking-[0.4em] font-semibold mb-1" style={{ fontFamily: 'var(--font-body)' }}>
          The Chronicle
        </p>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white/90" style={{ fontFamily: 'var(--font-heading)' }}>
          About the Novel
        </h2>
        <div className="flex items-center mt-2 max-w-xs mx-auto">
          <div className="w-full h-px bg-gradient-to-r from-transparent to-amber-600/60" />
          <div className="w-2 h-2 shrink-0 bg-black border border-amber-600 rotate-45 mx-1" />
          <div className="w-full h-px bg-gradient-to-r from-amber-600/60 to-transparent" />
        </div>
      </motion.div>

      {/* ── Main content ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="relative z-10 flex-1 flex flex-col lg:flex-row gap-4 lg:gap-6 items-stretch px-4 md:px-8 lg:px-12 pb-4 min-h-0"
      >
        {/* ─── LEFT: Poster ─── */}
        <motion.div
          variants={fadeIn}
          className="lg:w-[28%] flex-shrink-0 flex items-center justify-center"
        >
          <div className="relative w-full max-w-[200px] md:max-w-[240px] lg:max-w-full lg:h-full group">
            {/* Glow ring */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-amber-700/50 to-transparent blur-lg opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
            {/* Corner rune marks */}
            <span className="absolute top-2 left-2 text-amber-700/50 text-xs select-none">✦</span>
            <span className="absolute top-2 right-2 text-amber-700/50 text-xs select-none">✦</span>
            <span className="absolute bottom-2 left-2 text-amber-700/50 text-xs select-none">✦</span>
            <span className="absolute bottom-2 right-2 text-amber-700/50 text-xs select-none">✦</span>

            <div className="relative w-full overflow-hidden rounded-xl border border-amber-900/40 ">
              <Image
                src={novelDetails.poster}
                alt={novelDetails.title}
                width={360}
                height={520}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                priority
                quality={100}
              />
              {/* Bottom fade */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />
              {/* Status badge */}
              <div className="absolute top-3 left-3 right-3 text-center">
                <span className="inline-block bg-emerald-900/50 backdrop-blur-sm border border-emerald-700/50 text-emerald-400 text-[10px] md:text-xs uppercase tracking-[0.15em] px-3 py-1 rounded-full font-semibold">
                  {novelDetails.metadata.status}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ─── RIGHT: Details ─── */}
        <div className="flex-1 flex flex-col gap-3 min-h-0 overflow-auto lg:overflow-visible">

          {/* Title block */}
          <motion.div variants={fadeUp} className="flex-shrink-0">
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              {novelDetails.title}
            </h1>
            <p className="text-amber-500/90 text-sm md:text-base italic mt-0.5" style={{ fontFamily: 'var(--font-heading-alt)' }}>
              {novelDetails.subtitle}
            </p>
            <p className="text-white/40 text-xs mt-1" style={{ fontFamily: 'var(--font-body)' }}>
              by <span className="text-amber-700 italic font-semibold">{novelDetails.author}</span>
            </p>
          </motion.div>

          {/* Stats grid */}
          <motion.div variants={fadeUp} className="flex-shrink-0">
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6 gap-2">
              {statItems.map((item, i) => (
                <div
                  key={i}
                  className="relative group bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] hover:border-amber-800/50 rounded-xl p-3 text-center transition-all duration-300 cursor-default"
                >
                  <p className="text-lg leading-none mb-1" style={{ color: item.color }}>{item.icon}</p>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                    {item.label}
                  </p>
                  <p className="text-sm font-bold" style={{ color: item.color, fontFamily: 'var(--font-heading)' }}>
                    {item.getValue()}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Genres */}
          <motion.div variants={fadeUp} className="flex-shrink-0">
            <div className="flex flex-wrap gap-1.5">
              {novelDetails.metadata.genre.map((g, i) => (
                <span
                  key={i}
                  className="text-[11px] px-2.5 py-1 rounded-full border border-amber-700/40 bg-amber-900/10 text-amber-400/90 font-medium tracking-wide"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {g}
                </span>
              ))}
              {novelDetails.tags.map((tag, i) => (
                <span
                  key={`tag-${i}`}
                  className="text-[11px] px-2.5 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-white/40 tracking-wide"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div variants={fadeUp} className="flex items-center flex-shrink-0">
            <div className="h-px flex-1 bg-gradient-to-l from-amber-700 to-transparent" />
            <span className="text-amber-700 text-lg">◈</span>
            <div className="h-px flex-1 bg-gradient-to-r from-amber-700 to-transparent" />
          </motion.div>

          {/* Synopsis */}
          <motion.div variants={fadeUp} className="flex-1 min-h-0">
            <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] mb-2" style={{ fontFamily: 'var(--font-body)' }}>
              Synopsis
            </p>
            <div
              className="space-y-2 overflow-auto pr-1 max-h-[12rem] md:max-h-none"
              style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(180,100,0,0.3) transparent' }}
            >
              {novelDetails.synopsis.split('\n\n').map((para, i) => (
                <p
                  key={i}
                  className="text-white/65 text-xs md:text-sm leading-relaxed md:leading-relaxed font-(family-name:--font-heading)"
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Read Now */}
          <motion.div variants={fadeUp} className="flex-shrink-0 pt-1">
            <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] mb-2" style={{ fontFamily: 'var(--font-body)' }}>
              Read Now
            </p>
            <div className="flex flex-wrap gap-3">
              {novelDetails.platforms.map((platform, i) => (
                <a
                  key={i}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-amber-700/30 bg-gradient-to-r from-amber-900/20 to-black/30 hover:from-amber-800/30 hover:to-amber-900/20 hover:border-amber-600/60 transition-all duration-300 shadow-lg shadow-black/30"
                >
                  <img
                    src={platform.logo}
                    alt={platform.name}
                    className="w-6 h-6 rounded group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="text-sm font-semibold text-white/80 group-hover:text-amber-400 transition-colors duration-300" style={{ fontFamily: 'var(--font-heading)' }}>
                    {platform.name}
                  </span>
                  <svg className="w-3.5 h-3.5 text-white/20 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
