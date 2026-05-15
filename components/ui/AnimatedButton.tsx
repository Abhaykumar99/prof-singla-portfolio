'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ReactNode } from 'react';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
  icon?: boolean;
  id?: string;
}

/**
 * Animated button with multiple style variants.
 */
export default function AnimatedButton({
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  icon = false,
  id,
}: ButtonProps) {
  const base =
    'inline-flex items-center gap-2 font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-7 py-3 text-sm',
    lg: 'px-9 py-4 text-base',
  };

  const variants = {
    primary:   'bg-background text-foreground hover:bg-navy-600 focus:ring-navy-400 shadow-card hover:shadow-hover',
    secondary: 'bg-white text-foreground hover:bg-gray-50 focus:ring-navy-300 shadow-card',
    outline:   'border-2 border-white text-foreground hover:bg-white hover:text-foreground focus:ring-white',
    gold:      'bg-gold text-foreground hover:bg-gold-600 focus:ring-gold-400 shadow-gold hover:shadow-hover',
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  const inner = (
    <>
      {children}
      {icon && (
        <motion.span
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <ArrowRight className="w-4 h-4" />
        </motion.span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} id={id} className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button id={id} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
