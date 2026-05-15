'use client';
import { motion } from 'framer-motion';
import {
  GraduationCap, Tv, TrendingUp, Target, Briefcase, Recycle,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';
import { SERVICES } from '@/utils/constants';

const ICON_MAP: Record<string, React.ElementType> = {
  GraduationCap, Tv, TrendingUp, Target, Briefcase, Recycle,
};

const TAG_COLORS: Record<string, string> = {
  Academic:  'bg-gold/10 text-gold border-[#C9A84C]/30',
  Corporate: 'bg-[#A8B4C8]/10 text-muted border-[#A8B4C8]/30',
  Mentoring: 'bg-gold/10 text-gold border-[#C9A84C]/30',
  Consulting:'bg-[#A8B4C8]/10 text-muted border-[#A8B4C8]/30',
  Initiative:'bg-gold/10 text-gold border-[#C9A84C]/30',
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Offerings"
          title="Professional Services"
          subtitle="From academic enrichment programmes to corporate consulting — a comprehensive range of management and IT expertise."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((svc, i) => {
            const Icon = ICON_MAP[svc.icon];
            const tagStyle = TAG_COLORS[svc.tag] || 'bg-gold/10 text-gold border-[#C9A84C]/30';
            
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="group flex flex-col bg-card rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(201,168,76,0.15)] transition-all duration-300 border border-border hover:border-[#C9A84C]/40 relative overflow-hidden"
              >
                {/* Subtle corner glow */}
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-gold/10 rounded-full blur-[30px] group-hover:bg-gold/20 transition-all duration-500 pointer-events-none" />

                {/* Icon + Tag */}
                <div className="flex items-start justify-between mb-6 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center shadow-[0_0_15px_rgba(201,168,76,0.1)] group-hover:bg-gold transition-colors duration-300">
                    <Icon className="w-6 h-6 text-gold group-hover:text-[#0A1628] transition-colors duration-300" />
                  </div>
                  <span className={`text-[10px] font-accent uppercase tracking-widest px-3 py-1 rounded-full border ${tagStyle}`}>
                    {svc.tag}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-foreground mb-3 relative z-10">{svc.title}</h3>
                <p className="font-sans text-sm text-muted leading-relaxed flex-1 relative z-10">{svc.description}</p>

                <Link
                  href={svc.href}
                  id={`service-cta-${svc.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="inline-flex items-center gap-1.5 mt-8 text-sm font-semibold text-gold hover:text-foreground transition-colors group/link relative z-10 w-fit"
                >
                  <span className="font-accent uppercase tracking-widest text-xs border-b border-transparent group-hover/link:border-[#F0EDE6] pb-0.5 transition-colors">Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
