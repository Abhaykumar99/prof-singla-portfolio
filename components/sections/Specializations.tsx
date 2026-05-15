'use client';
import { motion } from 'framer-motion';
import {
  Monitor, RefreshCw, BarChart2, Globe, Users, Brain
} from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { SPECIALIZATIONS } from '@/utils/constants';

const ICON_MAP: Record<string, React.ElementType> = {
  Monitor, RefreshCw, BarChart2, Globe, Users, Brain
};

const SKILL_GROUPS = [
  {
    category: 'Teaching',
    skills: ['Computer Applications', 'Management Information Systems', 'BPR', 'Strategic IT Management']
  },
  {
    category: 'Research',
    skills: ['MIS', 'e-Governance', 'Business Process Re-engineering', 'Customer Relationship Management', 'Communication & Time Management']
  },
  {
    category: 'Consulting',
    skills: ['Process Improvement', 'Education Administration', 'IT Advisory', 'SME Consulting']
  }
];

export default function Specializations() {
  return (
    <section id="specializations" className="py-24 bg-surface relative overflow-hidden">
      
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-background rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* ── Research & Specialization Grid ─────────────────────── */}
        <div className="mb-20">
          <SectionTitle
            eyebrow="Expertise"
            title="Research & Specialization"
            subtitle="Four decades of deep domain knowledge spanning the full spectrum of IT management and organisational transformation."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECIALIZATIONS.map((item, i) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="group relative p-8 bg-card rounded-2xl border border-border shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(201,168,76,0.15)] hover:border-[#C9A84C]/40 transition-all duration-300"
                >
                  <div className="w-12 h-12 mb-6 rounded-xl bg-background border border-border flex items-center justify-center group-hover:bg-gold transition-colors duration-300">
                    <Icon className="w-5 h-5 text-gold group-hover:text-[#0A1628] transition-colors duration-300" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Professional Skills Tag Cloud ──────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-background rounded-3xl p-8 md:p-12 border border-border shadow-2xl relative overflow-hidden"
        >
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Professional Skills Profile
          </h3>
          
          <div className="flex flex-col gap-8">
            {SKILL_GROUPS.map((group, idx) => (
              <div key={idx} className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                <div className="md:w-32 flex-shrink-0 pt-2">
                  <span className="font-accent text-xs tracking-[0.2em] uppercase text-gold font-semibold">
                    {group.category}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 flex-1">
                  {group.skills.map(skill => (
                    <span 
                      key={skill}
                      className="px-4 py-2 rounded-full bg-card border border-white/5 text-muted text-sm font-sans hover:border-[#C9A84C] hover:text-gold hover:shadow-[0_0_15px_rgba(201,168,76,0.2)] transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
