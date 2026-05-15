'use client';
import { motion } from 'framer-motion';
import { Award, FlaskConical, Users, BookOpen } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import AnimatedButton from '@/components/ui/AnimatedButton';
import { RESEARCH_PROJECTS } from '@/utils/constants';

export default function Research() {
  return (
    <section id="research" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-foreground/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionTitle
          eyebrow="Research"
          title="Research & Publications"
          subtitle="Peer-reviewed research spanning IT management, business process re-engineering, and digital governance."
          light
        />

        {/* ── IBM Award Banner ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-12 glass border border-gold-500/30 rounded-3xl p-7 flex flex-col sm:flex-row items-center gap-6"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center">
            <Award className="w-8 h-8 text-gold-400" />
          </div>
          <div>
            <span className="inline-block mb-1 px-3 py-0.5 bg-gold/20 rounded-full text-gold-400 text-xs font-bold tracking-widest uppercase">
              IBM Faculty Award 2008
            </span>
            <h3 className="font-serif text-xl font-bold text-foreground mt-1">"BPR or BPM: Way Ahead for India!"</h3>
            <p className="text-muted text-sm mt-1">
              Internationally evaluated and awarded by IBM for outstanding research in Business Process Re-engineering / Management.
            </p>
          </div>
        </motion.div>

        {/* ── Research Projects ─────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {RESEARCH_PROJECTS.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass border border-border rounded-2xl p-6 hover:border-gold-500/30 transition-colors duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-surface flex items-center justify-center mt-0.5">
                  <FlaskConical className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-foreground mb-1">{project.title}</h4>
                  <span className="text-xs text-gold-400 font-medium">{project.funder}</span>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{project.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Quick stats row ───────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {[
            { icon: BookOpen, value: '39', label: 'Research Papers Published' },
            { icon: BookOpen, value: '2',  label: 'Textbooks Authored' },
            { icon: Users,    value: '13+', label: 'PhD Scholars Guided' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="glass border border-border rounded-2xl p-5 flex items-center gap-4">
              <Icon className="w-8 h-8 text-gold-400 flex-shrink-0" />
              <div>
                <p className="font-serif text-2xl font-bold text-foreground">{value}</p>
                <p className="text-xs text-muted mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <AnimatedButton href="/research" variant="gold" size="lg" icon id="research-cta">
            View Full Research Portfolio
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
