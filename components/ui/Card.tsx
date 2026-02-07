'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  animate?: boolean;
}

export default function Card({ children, className = '', onClick, animate = true }: CardProps) {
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
        bg-card-bg rounded-kid-lg p-4 shadow-kid
        ${onClick ? 'cursor-pointer hover:shadow-kid-hover transition-shadow' : ''}
        ${className}
      `}
    >
      {children}
    </Wrapper>
  );
}
