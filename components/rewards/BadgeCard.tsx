'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/types';
import { format, parseISO } from 'date-fns';
import { Lock } from 'lucide-react';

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
      whileHover={{ y: -3 }}
      className={`
        flex flex-col items-center p-4 rounded-kid-xl text-center transition-all border
        ${isUnlocked
          ? 'bg-gradient-to-b from-accent/15 to-amber-50/50 border-accent/30 shadow-kid'
          : 'bg-white/40 border-gray-200/50'
        }
      `}
    >
      <motion.div
        className="text-4xl mb-2 relative"
        animate={{
          scale: isUnlocked ? 1 : 0.8,
          filter: isUnlocked ? 'grayscale(0)' : 'grayscale(1)',
          opacity: isUnlocked ? 1 : 0.35,
        }}
      >
        {isUnlocked ? badge.icon : (
          <div className="relative">
            <span className="opacity-30">{badge.icon}</span>
            <Lock size={14} className="absolute -bottom-1 -right-1 text-text-secondary" />
          </div>
        )}
        {isUnlocked && (
          <motion.div
            className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <span className="text-white text-[8px]">✓</span>
          </motion.div>
        )}
      </motion.div>
      <span className={`text-xs font-heading font-bold leading-tight ${
        isUnlocked ? 'text-text-primary' : 'text-text-secondary/50'
      }`}>
        {isUnlocked ? badge.name : '???'}
      </span>
      {isUnlocked && badge.unlockedAt && (
        <span className="text-[10px] text-accent-dark mt-0.5 font-body">
          {format(parseISO(badge.unlockedAt), 'MMM d')}
        </span>
      )}
      {!isUnlocked && (
        <span className="text-[10px] text-text-secondary/40 mt-0.5 font-body">
          Locked
        </span>
      )}
    </motion.button>
  );
}
