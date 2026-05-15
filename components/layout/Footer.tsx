'use client';
import Link from 'next/link';
import { Mail, Phone, Link as LinkIcon, MessageCircle, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/utils/constants';

const QUICK_LINKS = [
  { href: '/about',    label: 'Profile'               },
  { href: '/research', label: 'Research & Publications' },
  { href: '/exposure', label: 'Administrative & Industry Exposure' },
  { href: '/services', label: 'Professional Offerings' },
  { href: '/gallery',  label: 'Photo Gallery'          },
  { href: '/contact',  label: 'Contact Me'             },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background text-muted border-t border-[#C9A84C]/50">
      {/* ── Top bar ──────────────────────────────────── */}
      <div className="border-b border-border py-12">
        <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <Link href="/" id="footer-logo" className="block mb-5 group">
              <span className="font-serif text-2xl font-bold text-foreground group-hover:text-gold transition-colors">Prof. M.L. Singla</span>
              <br />
              <span className="text-[10px] font-accent uppercase text-gold tracking-[0.2em] mt-2 inline-block">IT Management Expert · FMS, Delhi</span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-xs font-sans">
              40+ years of expertise in Information Systems, Business Process Re-engineering,
              e-Governance, and Strategic IT Management.
            </p>
            <div className="flex gap-4 mt-6">
              <a id="footer-linkedin" href={SITE.linkedin} aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted hover:border-[#C9A84C] hover:text-gold hover:bg-gold/10 transition-all">
                <LinkIcon className="w-4 h-4" />
              </a>
              <a id="footer-twitter" href={SITE.twitter} aria-label="Twitter"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted hover:border-[#C9A84C] hover:text-gold hover:bg-gold/10 transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-foreground font-semibold text-xl mb-6 flex flex-col">
              Quick Links
              <span className="h-0.5 w-12 bg-gold mt-2 block" />
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    id={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors group font-sans tracking-wide"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-foreground font-semibold text-xl mb-6 flex flex-col">
              Contact
              <span className="h-0.5 w-12 bg-gold mt-2 block" />
            </h3>
            <ul className="space-y-5 text-sm font-sans">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center flex-shrink-0">
                  <Phone className="w-3.5 h-3.5 text-gold" />
                </div>
                <div className="flex flex-col gap-1 mt-1">
                  <a href={`tel:${SITE.phone}`} id="footer-phone" className="hover:text-gold transition-colors">
                    {SITE.phone} <span className="text-[10px] uppercase tracking-wider opacity-70 ml-1">Office</span>
                  </a>
                  <a href={`tel:${SITE.mobile}`} id="footer-mobile" className="hover:text-gold transition-colors">
                    {SITE.mobile} <span className="text-[10px] uppercase tracking-wider opacity-70 ml-1">Mobile</span>
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center flex-shrink-0">
                  <Mail className="w-3.5 h-3.5 text-gold" />
                </div>
                <div className="flex flex-col gap-1 mt-1">
                  <a href={`mailto:${SITE.email}`} id="footer-email" className="hover:text-gold transition-colors break-all">
                    {SITE.email}
                  </a>
                  <a href={`mailto:${SITE.emailFms}`} id="footer-email-fms" className="hover:text-gold transition-colors break-all">
                    {SITE.emailFms}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────── */}
      <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-muted/60 tracking-wide">
        <p>© 2004 – {year} Professor M.L. Singla ® All Rights Reserved.</p>
        <p className="text-center flex items-center gap-1">
          Designed with <span className="text-gold">♥</span>
        </p>
      </div>
    </footer>
  );
}
