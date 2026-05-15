import type { Metadata } from 'next';
import { Briefcase } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import AnimatedButton from '@/components/ui/AnimatedButton';

export const metadata: Metadata = {
  title: 'Career Journey | Prof. M.L. Singla',
  description: 'Learn about Prof. M.L. Singla — his career journey and leadership roles at FMS, University of Delhi.',
};

const CAREER = [
  { duration: '1-2-1985 onwards', role: 'Professor', org: 'Faculty of Management Studies, University of Delhi', details: 'Teaching Faculty & Leadership (Head & Dean 2014-2017)' },
  { duration: '19-7-1994 to 30-9-1996', role: 'Associate Professor', org: 'Management Development Institute (Gurgaon)', details: 'Teaching Faculty' },
  { duration: 'July-1983 to Jan-1985', role: 'Systems Consultant', org: 'Tata Consultancy Services (New Delhi)', details: 'Software and Management Consultancy' },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
      <section className="bg-background pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container-custom text-center relative z-10">
          <span className="inline-block mb-6 px-5 py-2 rounded-full border border-[#C9A84C]/30 text-xs text-gold font-accent tracking-[0.2em] uppercase">
            Professional Journey
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
            Career <span className="text-gold">Timeline</span>
          </h1>
          <p className="font-sans text-muted max-w-2xl mx-auto text-xl font-light">
            A continuous dedication to academic excellence, institutional leadership, and industry consulting.
          </p>
        </div>
      </section>

      {/* ── Career Timeline Section ─────────────────────────── */}
      <section className="py-24 bg-surface border-t border-border">
        <div className="container-custom max-w-5xl">
          <div className="relative">
            {/* Center line for desktop */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gold/20 md:-translate-x-1/2" />
            
            <div className="space-y-12">
              {CAREER.map((item, i) => (
                <div key={i} className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''} group`}>
                  
                  {/* Timeline icon */}
                  <div className="absolute left-8 md:left-1/2 top-6 -translate-x-1/2 md:-translate-y-1/2 w-12 h-12 rounded-full bg-card border-2 border-[#C9A84C] shadow-[0_0_20px_rgba(201,168,76,0.3)] flex items-center justify-center z-10 group-hover:bg-gold transition-colors duration-500">
                    <Briefcase className="w-5 h-5 text-gold group-hover:text-[#12203A] transition-colors duration-500" />
                  </div>

                  {/* Card Content */}
                  <div className={`md:w-[calc(50%-3rem)] ml-20 md:ml-0 bg-card p-8 rounded-2xl border border-border shadow-2xl group-hover:border-[#C9A84C]/50 transition-colors duration-500 relative ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <span className="font-accent text-xs font-semibold text-gold uppercase tracking-widest block mb-2">{item.duration}</span>
                    <h3 className="font-serif text-2xl font-bold text-foreground mt-1">{item.role}</h3>
                    <p className="font-sans text-lg text-muted mt-2 mb-4">{item.org}</p>
                    <span className="inline-block px-4 py-1.5 bg-background border border-border rounded-full text-xs text-muted font-sans tracking-wide">
                      {item.details}
                    </span>
                  </div>
                  
                  <div className="hidden md:block md:w-[calc(50%-3rem)]" />
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-center mt-24">
            <AnimatedButton href="/research" variant="gold" size="lg" icon id="career-to-research-cta">
              View Research & Publications
            </AnimatedButton>
          </div>
        </div>
      </section>
    </>
  );
}
