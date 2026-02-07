'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface StreakFireProps {
  streak: number;
  longestStreak: number;
}

export default function StreakFire({ streak, longestStreak }: StreakFireProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="flex items-center justify-center gap-8 py-6">
      <div className="text-center">
        <motion.div
          className="text-5xl mb-2"
          aria-hidden="true"
          animate={
            streak > 0 && !reducedMotion
              ? { scale: [1, 1.1, 1], rotate: [-3, 3, -3] }
              : {}
          }
          transition={{ repeat: Infinity, duration: 0.5 }}
        >
          🔥
        </motion.div>
        <span className="text-3xl font-heading font-bold text-streak-fire">
          {streak}
        </span>
        <p className="text-sm text-text-secondary font-body">Current</p>
      </div>
      <div className="w-px h-16 bg-gray-200" aria-hidden="true" />
      <div className="text-center">
        <div className="text-5xl mb-2" aria-hidden="true">🏆</div>
        <span className="text-3xl font-heading font-bold text-accent-dark">
          {longestStreak}
        </span>
        <p className="text-sm text-text-secondary font-body">Best</p>
      </div>
    </div>
  );
}
