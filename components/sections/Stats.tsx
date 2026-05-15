'use client';
import { useCountUp } from '@/hooks/useCountUp';
import { STATS } from '@/utils/constants';
import { motion } from 'framer-motion';

function StatCard({ value, suffix, label, index }: { value: number; suffix: string; label: string; index: number }) {
  const { count, ref } = useCountUp(value, 2000);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="flex flex-col items-center gap-2 p-8 relative"
    >
      {/* Vertical divider */}
      {index !== 0 && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-gold/20 hidden md:block" />
      )}
      <span id={`stat-${index}`} className="font-serif text-5xl md:text-6xl font-bold text-gold">
        {count}
        {suffix && <span className="text-gold ml-1">{suffix}</span>}
      </span>
      <span className="font-accent uppercase tracking-widest text-muted text-xs font-semibold text-center mt-2">
        {label}
      </span>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="bg-card border-y border-border py-6">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8">
          {STATS.map((s, i) => (
            <StatCard key={s.label} value={s.value} suffix={s.suffix} label={s.label} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
