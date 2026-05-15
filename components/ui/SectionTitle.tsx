'use client';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  centered?: boolean;
}

/**
 * Reusable animated section heading component.
 */
export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  light = false,
  centered = true,
}: SectionTitleProps) {
  return (
    <motion.div
      className={`mb-14 ${centered ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {eyebrow && (
        <span className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-gold/10 text-gold border border-gold-500/20">
          {eyebrow}
        </span>
      )}

      <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight ${light ? 'text-foreground' : 'text-foreground'}`}>
        {title}
      </h2>

      {subtitle && (
        <p className={`text-base md:text-lg max-w-2xl ${centered ? 'mx-auto' : ''} leading-relaxed ${light ? 'text-muted' : 'text-muted'}`}>
          {subtitle}
        </p>
      )}

      <motion.div
        className={`mt-5 h-1 w-16 rounded-full bg-gold ${centered ? 'mx-auto' : ''}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      />
    </motion.div>
  );
}
