'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function CoreConflict() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-10 md:py-22 px-6 overflow-hidden"
      style={{
        backgroundImage: "url('/images/fate.png')",
        backgroundSize: isMobile ? "cover" : "100% 100%",
        backgroundPosition: "center",
      }}
    >
      {/* <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" /> */}
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-amber-700/5 via-transparent to-transparent opacity-50" />

      <div className="flex flex-col items-center relative max-w-4xl mx-auto text-center">
        {/* Section Header */}
        <div
          className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            } text-shadow-md text-shadow-black`}
        >
          <h2 className="text-amber-700 text-3xl md:text-4xl lg:text-5xl font-(family-name:--font-heading) mb-4">
            When Destiny Breaks Its Own Rules
          </h2>

          <div className="flex items-center mb-4">
            <div className="h-px flex-1 bg-gradient-to-l from-amber-700 to-transparent" />
            <span className="text-amber-700 text-2xl">◈</span>
            <div className="h-px flex-1 bg-gradient-to-r from-amber-700 to-transparent" />
          </div>
        </div>

        {/* Main Conflict Text */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          className="w-full max-w-3xl glass-card border border-white/5 p-8 md:p-14 rounded-xl shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-700/10 blur-[80px] rounded-full group-hover:bg-amber-700/20 transition-all duration-1000" />

          <svg className="w-12 h-12 text-amber-900/90 absolute top-4 left-4 brightness-75" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>

          <p className="relative z-10 text-md md:text-xl text-white/90 leading-loose md:leading-loose font-(family-name:--font-heading-alt) italic">
            “From a love that defied the divine, <br className="hidden md:block" />
            a name rose beyond fate's erasure. <br className="hidden md:block" />
            Thrones tremble at his ascent, <br className="hidden md:block" />
            even the ageless falter in dread. <br className="hidden md:block" />
            His path was never shaped by choice, <br className="hidden md:block" />
            but <span className="text-amber-500 font-(family-name:--font-heading) font-black text-glow-gold filter">
              etched into destiny itself.
            </span> ”
          </p>

          <div className="absolute bottom-4 right-8 text-xs text-white/30 uppercase tracking-[0.3em] font-(family-name:--font-body)">
            Prophecy — 01
          </div>
        </motion.div>

        {/* Tagline Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="mt-16 text-center max-w-2xl px-4 relative z-20 bg-black/50 backdrop-blur-[1px] rounded-xl"
        >
          <p className="font-(family-name:--font-heading-alt) text-white/60 text-sm md:text-base tracking-[0.1em] font-light leading-relaxed italic">
            This is not a story of choices to be made.<br />
            <span className="text-amber-500/90 font-medium">It is the echo of decisions made long before he was born.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
