'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { toHijriDate } from '@/lib/utils';
import { format } from 'date-fns';

export default function Header() {
  const profile = useAppStore((s) => s.profile);
  const streak = useAppStore((s) => s.streak);
  const today = new Date();
  const reducedMotion = useReducedMotion();
  const hijriDate = toHijriDate(today);

  return (
    <header className="px-4 pt-4 pb-2">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-heading font-bold text-text-primary">
            Assalamu Alaikum, {profile?.name || 'Friend'}! <span aria-hidden="true">🌟</span>
          </h1>
          <p className="text-sm text-text-secondary mt-0.5 font-body">
            {format(today, 'EEEE, MMMM d, yyyy')}
          </p>
          {hijriDate && (
            <p className="text-xs text-text-secondary mt-0.5">
              {hijriDate}
            </p>
          )}
        </div>
        {streak.currentStreak > 0 && (
          <motion.div
            className="flex items-center gap-1 bg-streak-fire/10 px-3 py-1.5 rounded-pill"
            animate={reducedMotion ? {} : { scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            aria-label={`Current streak: ${streak.currentStreak} days`}
          >
            <span className="text-xl" aria-hidden="true">🔥</span>
            <span className="font-heading font-bold text-streak-fire text-lg">
              {streak.currentStreak}
            </span>
          </motion.div>
        )}
      </div>
    </header>
  );
}
