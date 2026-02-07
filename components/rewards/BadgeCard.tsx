'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/types';
import { format, parseISO } from 'date-fns';

interface BadgeCardProps {
  badge: Badge;
  onClick: () => void;
}

export default function BadgeCard({ badge, onClick }: BadgeCardProps) {
  const isUnlocked = !!badge.unlockedAt;

  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className={`
        flex flex-col items-center p-4 rounded-kid-lg text-center
        ${isUnlocked ? 'bg-accent/10' : 'bg-gray-50'}
        transition-colors
      `}
    >
      <motion.div
        className="text-4xl mb-2"
        animate={{
          scale: isUnlocked ? 1 : 0.8,
          filter: isUnlocked ? 'grayscale(0)' : 'grayscale(1)',
          opacity: isUnlocked ? 1 : 0.4,
        }}
      >
        {isUnlocked ? badge.icon : '???'}
      </motion.div>
      <span
        className={`text-sm font-heading font-bold ${
          isUnlocked ? 'text-text-primary' : 'text-text-secondary'
        }`}
      >
        {isUnlocked ? badge.name : '???'}
      </span>
      {isUnlocked && badge.unlockedAt && (
        <span className="text-xs text-text-secondary mt-1">
          {format(parseISO(badge.unlockedAt), 'MMM d')}
        </span>
      )}
    </motion.button>
  );
}
