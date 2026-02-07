'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { toHijriDate } from '@/lib/utils';
import { getTimeGreeting, getDailyQuote } from '@/lib/constants';
import { format } from 'date-fns';
import { Quote } from 'lucide-react';

export default function Header() {
  const profile = useAppStore((s) => s.profile);
  const streak = useAppStore((s) => s.streak);
  const totalStars = useAppStore((s) => s.totalStars);
  const today = new Date();
  const { greeting, emoji } = getTimeGreeting();
  const quote = getDailyQuote();

  return (
    <header className="px-4 pt-4 pb-2">
      {/* Greeting row */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-sm text-text-secondary font-body">
            {greeting} {emoji}
          </p>
          <h1 className="text-2xl font-heading font-black text-text-primary leading-tight">
            {profile?.name || 'Friend'}
            <span className="inline-block ml-1 text-xl">{profile?.avatar}</span>
          </h1>
          <div className="flex items-center gap-2 mt-0.5">
            <p className="text-xs text-text-secondary font-body">
              {format(today, 'EEEE, MMM d')}
            </p>
            <span className="text-text-secondary/30">|</span>
            <p className="text-xs text-primary/60 font-arabic" dir="rtl">
              {toHijriDate(today)}
            </p>
          </div>
        </div>

        {/* Stats badges */}
        <div className="flex items-center gap-2">
          {totalStars > 0 && (
            <motion.div
              className="flex items-center gap-1 bg-accent/15 px-2.5 py-1 rounded-pill"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-sm">⭐</span>
              <span className="font-heading font-bold text-accent-dark text-sm">{totalStars}</span>
            </motion.div>
          )}
          {streak.currentStreak > 0 && (
            <motion.div
              className="flex items-center gap-1 bg-gradient-to-r from-streak-fire/15 to-red-400/10 px-2.5 py-1 rounded-pill"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <motion.span
                className="text-sm"
                animate={{ rotate: [-3, 3, -3] }}
                transition={{ repeat: Infinity, duration: 0.4 }}
              >🔥</motion.span>
              <span className="font-heading font-bold text-streak-fire text-sm">
                {streak.currentStreak}
              </span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Daily quote */}
      <motion.div
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary/5 via-primary/8 to-secondary/5 rounded-kid-lg px-4 py-3 border border-primary/10"
      >
        <div className="flex gap-2">
          <Quote size={14} className="text-primary/40 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs text-text-primary font-body italic leading-relaxed">
              &ldquo;{quote.text}&rdquo;
            </p>
            <p className="text-[10px] text-primary/60 font-heading font-semibold mt-1">
              — {quote.source}
            </p>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
