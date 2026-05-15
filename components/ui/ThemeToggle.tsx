'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by only rendering after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-16 h-8 rounded-full bg-surface border border-border" />;
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="relative flex items-center w-16 h-8 rounded-full bg-surface border border-border overflow-hidden transition-colors hover:border-gold"
      aria-label="Toggle Dark Mode"
    >
      <div className="flex w-full justify-between px-2 text-gold z-0">
        <Sun className="w-4 h-4" />
        <Moon className="w-4 h-4" />
      </div>

      <motion.div
        className="absolute w-6 h-6 bg-gold rounded-full z-10 shadow-gold"
        initial={false}
        animate={{
          x: isDark ? 32 : 4,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
}
