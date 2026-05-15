'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { TESTIMONIALS } from '@/utils/constants';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  const t = TESTIMONIALS[current];

  return (
    <section id="testimonials" className="section-padding bg-background">
      <div className="container-custom max-w-4xl">
        <SectionTitle
          eyebrow="Testimonials"
          title="What People Say"
          subtitle="Feedback from PhD scholars, students, and consulting clients who have worked with Prof. Singla."
        />

        <div className="relative">
          {/* ── Card ─────────────────────────────────────────── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-card rounded-3xl p-10 md:p-14 relative overflow-hidden border border-border shadow-card"
            >
              {/* Big quote icon */}
              <Quote className="absolute top-8 right-8 w-20 h-20 text-gold/10" />

              {/* Quote */}
              <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed italic mb-10 relative z-10">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                  <span className="text-[#0A1628] font-serif font-bold text-lg">{t.initials}</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* ── Controls ──────────────────────────────────────── */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              id="testimonial-prev"
              onClick={prev}
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted hover:border-[#C9A84C] hover:text-gold hover:bg-gold/10 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  id={`testimonial-dot-${i}`}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 bg-gold' : 'w-2 bg-[#A8B4C8]/30'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              id="testimonial-next"
              onClick={next}
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted hover:border-[#C9A84C] hover:text-gold hover:bg-gold/10 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
