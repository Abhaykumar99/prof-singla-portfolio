import type { Metadata } from 'next';
import Contact from '@/components/sections/Contact';

export const metadata: Metadata = {
  title: 'Contact Prof. M.L. Singla',
  description: 'Contact Prof. M.L. Singla for consulting inquiries, mentoring, speaking engagements, and academic collaboration.',
};

export default function ContactPage() {
  return (
    <>
      {/* ── Page Hero ─────────────────────────── */}
      <section className="hero-bg pt-32 pb-20 text-center">
        <div className="container-custom">
          <span className="inline-block mb-4 px-4 py-1 rounded-full glass border border-border text-xs text-gold-400 font-semibold tracking-widest uppercase">
            Contact
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-muted max-w-xl mx-auto">
            Reach out for consulting inquiries, mentoring, speaking engagements, or academic collaboration.
          </p>
        </div>
      </section>

      {/* ── Contact Section (reused component) ── */}
      <Contact />
    </>
  );
}
