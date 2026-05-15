'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ChevronDown, BookOpen, Award, FileText, Briefcase } from 'lucide-react';
import AnimatedButton from '@/components/ui/AnimatedButton';

function CountUp({ end, suffix = '', duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const stepTime = Math.abs(Math.floor((duration * 1000) / end));
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen bg-background overflow-hidden flex items-center">
      
      {/* ── Diagonal Split Background & Particles ────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background" />
        {/* Diagonal split shape */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-surface skew-x-[-12deg] origin-bottom-right shadow-2xl" />
        
        {/* Particles */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-gold rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container-custom relative z-10 w-full pt-32 pb-20">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          
          {/* ── Left: Portrait ────────────────────────────────────────── */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-5/12 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px]">
              {/* Gold decorative rings */}
              <div className="absolute inset-[-15px] rounded-full border border-[#C9A84C]/30 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-[-30px] rounded-full border border-border animate-[spin_30s_linear_infinite_reverse]" />
              
              <div className="w-full h-full rounded-full border-4 border-[#C9A84C] overflow-hidden shadow-[0_0_40px_rgba(201,168,76,0.3)] relative bg-card">
                {/* 
                  Using a standard img tag because next/image requires width/height. 
                  It relies on the profile.jpg placed by the user. 
                */}
                <img 
                  src="/images/profile.png" 
                  alt="Dr. M. L. Singla" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

          {/* ── Right: Typography & Stats ─────────────────────────────── */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-7/12 text-center lg:text-left"
          >
            <span className="inline-block font-accent tracking-[0.2em] uppercase text-gold text-xs md:text-sm mb-4">
              Faculty of Management Studies, DU
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground mb-4 leading-[1.1]">
              Prof. M.L. <span className="text-gold">Singla</span>
            </h1>
            <p className="font-sans text-xl md:text-2xl text-muted font-light mb-12 max-w-2xl mx-auto lg:mx-0">
              Senior Professor of Information Technology Management (Retd.)
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 md:gap-12 mb-12">
              <div className="flex flex-col items-center lg:items-start group">
                <Briefcase className="w-6 h-6 text-gold mb-2 opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-1">
                  <CountUp end={40} suffix="+" duration={2} />
                </span>
                <span className="font-accent text-[10px] uppercase tracking-widest text-muted">Years Experience</span>
              </div>
              <div className="flex flex-col items-center lg:items-start group">
                <FileText className="w-6 h-6 text-gold mb-2 opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-1">
                  <CountUp end={39} duration={2} />
                </span>
                <span className="font-accent text-[10px] uppercase tracking-widest text-muted">Research Papers</span>
              </div>
              <div className="flex flex-col items-center lg:items-start group">
                <Award className="w-6 h-6 text-gold mb-2 opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-1">
                  <CountUp end={3} duration={1} />
                </span>
                <span className="font-accent text-[10px] uppercase tracking-widest text-muted">Research Projects</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <AnimatedButton href="/about" variant="gold" size="lg" icon id="hero-cta-profile">
                <BookOpen className="w-4 h-4" />
                View Full Profile
              </AnimatedButton>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Scroll indicator ───────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted text-[10px]"
      >
        <span className="font-accent tracking-widest uppercase">Explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}>
          <ChevronDown className="w-4 h-4 text-gold" />
        </motion.div>
      </motion.div>

    </section>
  );
}
