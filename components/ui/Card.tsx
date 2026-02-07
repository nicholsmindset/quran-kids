'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  animate?: boolean;
  variant?: 'default' | 'glass' | 'gradient';
}

export default function Card({ children, className = '', onClick, animate = true, variant = 'default' }: CardProps) {
  const baseClasses = {
    default: 'bg-white/90 rounded-kid-xl p-5 shadow-kid border border-white/80',
    glass: 'glass-card rounded-kid-xl p-5 shadow-kid',
    gradient: 'bg-gradient-to-br from-white to-purple-50/50 rounded-kid-xl p-5 shadow-kid border border-white/80',
  };

  const Wrapper = animate ? motion.div : 'div';
  const animateProps = animate
    ? {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { type: 'spring', stiffness: 300, damping: 25 },
      }
    : {};

  return (
    <Wrapper
      {...animateProps}
      onClick={onClick}
      className={`
        ${baseClasses[variant]}
        ${onClick ? 'cursor-pointer hover:shadow-kid-hover hover:-translate-y-0.5 transition-all duration-200' : ''}
        ${className}
      `}
    >
      {children}
    </Wrapper>
  );
}
