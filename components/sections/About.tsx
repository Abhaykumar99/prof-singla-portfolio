'use client';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const EDUCATION = [
  { year: '1992', degree: 'Ph.D. (Management)', institution: 'University of Delhi (Delhi)' },
  { year: '1983', degree: 'MBA (Full-Time)',    institution: 'University of Delhi (Delhi)' },
  { year: '1981', degree: 'Mechanical Engineering', institution: 'Punjab University (Chandigarh)' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10 items-center">
          
          {/* ── Left: Bio Blockquote ─────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="pl-8 md:pl-10 border-l-4 border-[#C9A84C] relative py-2">
              {/* Decorative quote mark */}
              <div className="absolute -top-4 -left-[22px] text-5xl font-serif text-gold opacity-50">"</div>
              
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Legacy of Academic Excellence
              </h2>
              
              <div className="space-y-5 font-sans text-lg md:text-xl text-muted font-light leading-relaxed">
                <p>
                  Superannuated as Senior Professor of Information Technology Management, Prof. M.L. Singla has been a distinguished member of the faculty at the <strong className="text-foreground font-normal">Faculty of Management Studies (FMS)</strong>, University of Delhi since 1985.
                </p>
                <p>
                  With more than 40 years of professional experience across academia and industry—including roles at Management Development Institute, Gurgaon, and Tata Consultancy Services—his expertise lies deeply within <strong className="text-foreground font-normal">Information Systems, Business Process Re-engineering, and e-Governance</strong>.
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Education Timeline ────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="bg-card rounded-2xl p-8 border border-border shadow-2xl relative">
              
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="w-6 h-6 text-gold" />
                <h3 className="font-serif text-2xl font-semibold text-foreground">Educational Pedigree</h3>
              </div>
              
              <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-[11px] before:w-[2px] before:bg-gold/20">
                {EDUCATION.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="relative pl-10"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-[7px] top-1.5 w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_10px_rgba(201,168,76,0.6)]" />
                    
                    <div className="inline-block px-3 py-1 bg-gold/10 border border-[#C9A84C]/30 text-gold text-[10px] uppercase font-accent tracking-widest rounded-full mb-2">
                      {item.year}
                    </div>
                    <h4 className="font-sans text-lg font-semibold text-foreground">{item.degree}</h4>
                    <p className="font-sans text-sm text-muted mt-1">{item.institution}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
