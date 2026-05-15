'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/utils/constants';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const pathname = usePathname();

  /* ── Scroll detection ──────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Close mobile menu on route change ──────────────────── */
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/90 backdrop-blur-md border-b border-border py-4 shadow-glass'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          {/* ── Logo ─────────────────────────────────────── */}
          <Link href="/" id="nav-logo" className="group flex flex-col">
            <span className="font-serif font-bold text-2xl text-foreground tracking-wide transition-colors group-hover:text-gold">
              Prof. M.L. Singla
            </span>
            <span className="text-[10px] font-accent uppercase tracking-[0.2em] text-muted mt-1 transition-colors group-hover:text-foreground">
              IT Management · FMS, Delhi
            </span>
          </Link>

          {/* ── Desktop links ────────────────────────────── */}
          <ul className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    id={`nav-${link.label.toLowerCase()}`}
                    className={`nav-link text-sm font-sans tracking-wide transition-colors ${
                      active
                        ? 'text-gold font-semibold'
                        : 'text-muted hover:text-foreground'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute -bottom-2 left-0 w-full h-[2px] bg-gold"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
            <li>
              <ThemeToggle />
            </li>
          </ul>

          {/* ── Mobile hamburger ─────────────────────────── */}
          <button
            id="nav-mobile-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-foreground hover:bg-surface hover:bg-card transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-xl border-b border-border pt-24 pb-8 px-6 lg:hidden shadow-2xl"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    id={`mobile-nav-${link.label.toLowerCase()}`}
                    className={`block px-4 py-3 rounded-xl font-sans text-lg transition-colors ${
                      pathname === link.href ? 'bg-card font-semibold text-gold' : 'text-muted hover:text-foreground hover:bg-surface'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.06 }}
                className="mt-4 flex justify-center"
              >
                <ThemeToggle />
              </motion.li>
            </ul>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
