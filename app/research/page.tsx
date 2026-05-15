'use client';

import { motion } from 'framer-motion';
import { FlaskConical, Users, Award, BookType, FileText, Presentation } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import AnimatedButton from '@/components/ui/AnimatedButton';

const RESEARCH_PROJECTS = [
  { funder: 'UGC', title: 'Use of Executive Information System as a Management Tool', description: 'A Status Report on Indian Manufacturing & Services Industry' },
  { funder: 'ONGC', title: 'Developing Information Technology (IT) Leadership', description: 'Oil & Natural Gas Corporation Ltd (ONGC)' },
  { funder: 'DDA', title: 'Dimensioning IT Potential', description: 'Delhi Development Authority (DDA)' },
  { funder: 'MHRD', title: 'Adult and Continuing Education: An e-Learning Approach', description: 'Ministry of Human Resource Development' },
];

const PHD_SCHOLARS = [
  'Dr. Rajesh Bheda (2002)', 'Dr. Ahmad Ali Mohammed (2004)', 'Dr. C.S. Arora',
  'Dr. Reena Sethi (2007)', 'Dr. Harman Preet Singh (2011)', 'Dr. Mojtaba Pour Salimi (2012)',
  'Dr. Anuj K. Srivastava (2016)', 'Dr. Navneet Kr. Sharma (2017)', 'Dr. Sandeep Goyal (2018)',
  'Dr. Apoorv Durga (2018)', 'Dr. Virander Kumar (2019)', 'Dr. Apeksha Hooda (2021)', 'Dr. Praveen Kumar (2022)'
];

const PUBLICATIONS = [
  { type: 'Book', title: 'Digital Business: Concepts and Applications', venue: 'Galgotia, New Delhi', year: '2021', icon: BookType },
  { type: 'Book', title: 'MIS in Public Sector', venue: 'Puja Publishers, Delhi', year: '1992', icon: BookType },
  { type: 'Paper', title: 'Digital Transformation in the post-pandemic world', venue: 'Management Research', year: '2022', icon: FileText },
  { type: 'Paper', title: 'The interplay of core competencies driving E-Governance success', venue: 'International Journal of Electronic Government Research', year: '2020', icon: FileText },
  { type: 'Paper', title: 'Social Media gives you competitive advantage', venue: 'Indian Journal of Science and Technology', year: '2015', icon: FileText },
  { type: 'Paper', title: 'Who needs E-Commerce? Case of India', venue: 'Business Review', year: '2004', icon: FileText },
  { type: 'Paper', title: 'E-governance: Transforming the Government', venue: 'Journal of Management Research', year: '2002', icon: FileText },
  { type: 'Paper', title: 'Productivity Research in Indian Apparel Industry', venue: 'Productivity', year: '2001', icon: FileText },
  { type: 'Paper', title: 'Corporate Information Policy - A Study of Indian Public Sector', venue: 'Journal of Institute of Public Enterprise', year: '1995', icon: FileText },
];

export default function ResearchPage() {
  return (
    <>
      {/* ── Page Hero ─────────────────────────── */}
      <section className="bg-background pt-40 pb-24 relative overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container-custom relative z-10">
          <span className="inline-block mb-6 px-5 py-2 rounded-full border border-[#C9A84C]/30 text-xs text-gold font-accent tracking-[0.2em] uppercase">
            Research
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
            Research & <span className="text-gold">Publications</span>
          </h1>
          <p className="text-muted text-xl font-light max-w-2xl mx-auto">
            Sponsored research projects, published papers, doctoral guidance, and outreach spanning four decades.
          </p>
        </div>
      </section>

      {/* ── IBM Award ─────────────────────────── */}
      <section className="py-12 bg-surface">
        <div className="container-custom max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-8 bg-card p-10 rounded-3xl border border-[#C9A84C]/40 shadow-[0_0_30px_rgba(201,168,76,0.1)] relative overflow-hidden group hover:border-[#C9A84C]/80 transition-colors duration-500"
          >
            <div className="absolute right-0 top-0 w-64 h-64 bg-gold/10 rounded-full blur-[80px] group-hover:bg-gold/20 transition-colors duration-500 pointer-events-none" />
            
            <div className="w-24 h-24 rounded-2xl bg-background border border-[#C9A84C]/30 flex items-center justify-center flex-shrink-0 z-10">
              <Award className="w-12 h-12 text-gold" />
            </div>
            <div className="z-10 text-center sm:text-left">
              <span className="font-accent text-xs font-bold text-gold tracking-[0.2em] uppercase block mb-3">IBM Faculty Award (2008)</span>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-3">"BPR or BPM: Way Ahead for India!"</h2>
              <p className="text-muted text-lg font-light max-w-2xl leading-relaxed">
                Awarded following an international evaluation for outstanding research contribution in Business Process Re-engineering and Management.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Research Projects ──────────────────── */}
      <section className="py-24 bg-background">
        <div className="container-custom max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Sponsored Projects</h2>
            <p className="text-muted max-w-2xl mx-auto font-light">Research projects completed across government, industry, and academic institutions.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {RESEARCH_PROJECTS.map((project, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-8 border border-border shadow-lg hover:shadow-[0_0_20px_rgba(201,168,76,0.15)] hover:border-[#C9A84C]/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300">
                  <FlaskConical className="w-5 h-5 text-gold group-hover:text-[#0A1628] transition-colors duration-300" />
                </div>
                <span className="font-accent text-xs font-bold text-gold uppercase tracking-[0.15em] block mb-2">{project.funder}</span>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3 leading-snug">{project.title}</h3>
                <p className="font-sans text-sm text-muted leading-relaxed">{project.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Publications Grid ──────────────────── */}
      <section className="py-24 bg-surface border-t border-border">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Publications & Literature</h2>
            <p className="text-muted max-w-2xl mx-auto font-light">A selection of authored books and peer-reviewed research papers.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUBLICATIONS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card p-8 rounded-2xl border border-border shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(201,168,76,0.2)] hover:border-[#C9A84C]/40 transition-all duration-300 flex flex-col group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-[40px] group-hover:bg-gold/15 transition-colors duration-500 pointer-events-none" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                      <Icon className="w-4 h-4 text-gold" />
                    </div>
                    <span className="font-accent text-[10px] font-bold uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-border">
                      {item.year}
                    </span>
                  </div>
                  
                  <span className="font-sans text-[11px] font-semibold text-muted uppercase tracking-wider mb-2">{item.type}</span>
                  <h3 className="font-serif text-lg font-bold text-foreground mb-3 leading-snug group-hover:text-gold transition-colors">{item.title}</h3>
                  <p className="font-sans text-sm text-muted mt-auto border-t border-border pt-4 italic">
                    {item.venue}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PhD Scholars ───────────────────────── */}
      <section className="py-24 bg-background relative">
        <div className="absolute inset-0 bg-background" />
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(200,164,93,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,164,93,0.3) 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />
        
        <div className="container-custom max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Doctoral Guidance</h2>
            <p className="text-muted max-w-2xl mx-auto font-light">Guided 13 completed PhDs, 3 currently registered, and 1,200+ MBA dissertations.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {PHD_SCHOLARS.map((scholar, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-4 bg-card border border-border hover:border-[#C9A84C]/30 rounded-xl p-4 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-background border border-[#C9A84C]/30 flex items-center justify-center flex-shrink-0 font-sans font-bold text-gold text-[10px]">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <p className="text-sm text-foreground font-medium">{scholar}</p>
              </motion.div>
            ))}
            
            <div className="flex flex-col justify-center items-center gap-3 bg-gradient-to-br from-[#12203A] to-[#0A1628] border border-[#C9A84C]/40 rounded-xl p-6 col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-3 text-center shadow-[0_0_30px_rgba(201,168,76,0.1)]">
              <Users className="w-8 h-8 text-gold mb-1" />
              <p className="text-2xl font-serif font-bold text-foreground">1,200+ MBA Dissertations</p>
              <p className="text-sm text-muted">Guided extensively over a 40-year academic career.</p>
            </div>
          </div>
          
          <div className="text-center mt-20">
            <AnimatedButton href="/contact" variant="gold" size="lg" icon id="research-contact-cta">
              Research Collaboration Inquiry
            </AnimatedButton>
          </div>
        </div>
      </section>
    </>
  );
}
