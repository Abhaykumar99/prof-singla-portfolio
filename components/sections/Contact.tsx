'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, Send, Check, MapPin, Building2, Home, Link as LinkIcon, MessageCircle } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { SITE } from '@/utils/constants';

type FormData = {
  name:    string;
  email:   string;
  phone?:  string;
  subject: string;
  message: string;
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    /* In production, replace with your API call */
    await new Promise((r) => setTimeout(r, 1200));
    console.log('Form submitted:', data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  const CONTACT_ITEMS = [
    { icon: Building2, label: 'Workplace', value: SITE.workplace, href: '#' },
    { icon: Home,      label: 'Residence', value: SITE.residence, href: '#' },
    { icon: Phone,     label: 'Mobile', value: SITE.mobile, href: `tel:${SITE.mobile}` },
    { icon: Phone,     label: 'Tel (Home)', value: SITE.phone, href: `tel:${SITE.phone}` },
    { icon: Mail,      label: 'Primary Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Mail,      label: 'FMS Email', value: SITE.emailFms, href: `mailto:${SITE.emailFms}` },
    { icon: LinkIcon,  label: 'LinkedIn', value: 'linkedin.com/in/mlsingla58', href: SITE.linkedin },
    { icon: MessageCircle,   label: 'Twitter (X)', value: '@drmlsingla', href: SITE.twitter },
  ];

  return (
    <section id="contact" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionTitle
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Reach out for consulting inquiries, speaking engagements, or academic mentoring."
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* ── Contact Details ──────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                id={`contact-${label.toLowerCase().replace(/\s+/g, '-')}`}
                className="flex items-start gap-5 p-5 glass border border-border rounded-2xl hover:border-gold-500/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/25 transition-colors">
                  <Icon className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <p className="text-xs text-muted font-medium mb-0.5">{label}</p>
                  <p className="text-foreground text-sm leading-relaxed">{value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* ── Form ─────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass border border-border rounded-3xl p-8"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                  <Check className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="font-serif text-2xl text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted text-sm">Thank you for reaching out. Prof. Singla will get back to you shortly.</p>
              </div>
            ) : (
              <form id="contact-form" onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-muted font-medium mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs text-muted font-medium mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                      })}
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs text-muted font-medium mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g. Consulting Inquiry"
                    {...register('subject', { required: 'Subject is required' })}
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                  />
                  {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs text-muted font-medium mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us about your inquiry..."
                    {...register('message', { required: 'Message is required', minLength: { value: 20, message: 'Minimum 20 characters' } })}
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
                </div>

                <button
                  id="contact-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-600 text-foreground font-semibold py-3.5 rounded-xl transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {isSubmitting ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
