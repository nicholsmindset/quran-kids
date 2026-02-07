'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface StarCounterProps {
  count: number;
}

export default function StarCounter({ count }: StarCounterProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center py-8">
      <motion.div
        className="text-6xl mb-4"
        aria-hidden="true"
        animate={reducedMotion ? {} : { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 3, repeatDelay: 1 }}
      >
        ⭐
      </motion.div>
      <motion.span
        key={count}
        initial={{ scale: 1.5, color: '#FDCB6E' }}
        animate={{ scale: 1, color: '#2D3436' }}
        className="text-4xl font-heading font-bold"
      >
        {count}
      </motion.span>
      <span className="text-text-secondary font-body text-lg mt-1">
        {count === 1 ? 'Star' : 'Stars'} Earned
      </span>
    </div>
  );
}
