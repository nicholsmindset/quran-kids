'use client';

import { motion } from 'framer-motion';
import { getProgressColor } from '@/lib/utils';

interface DailyProgressProps {
  percentage: number;
  completed: number;
  total: number;
}

export default function DailyProgress({ percentage, completed, total }: DailyProgressProps) {
  const size = 160;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const color = getProgressColor(percentage);

  const getMessage = () => {
    if (percentage === 100) return 'MashaAllah! All done! 🎉';
    if (percentage >= 75) return 'Almost there! Keep going! 💪';
    if (percentage >= 50) return 'Halfway done! Great work! ⭐';
    if (percentage > 0) return 'Good start! You can do it! 🌟';
    return 'Bismillah! Let\'s begin! ✨';
  };

  return (
    <div className="flex flex-col items-center py-4">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Glow behind the ring */}
        <div
          className="absolute inset-4 rounded-full blur-xl opacity-20 transition-all duration-500"
          style={{ backgroundColor: color }}
        />

        {/* Background circle */}
        <svg width={size} height={size} className="transform -rotate-90">
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: color, stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: color, stopOpacity: 0.6 }} />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke="#F0F0F0" strokeWidth={strokeWidth}
            opacity={0.5}
          />
          <motion.circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke="url(#progressGradient)"
            strokeWidth={strokeWidth} strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            key={percentage}
            initial={{ scale: 1.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-3xl font-heading font-black"
            style={{ color }}
          >
            {percentage}%
          </motion.span>
          <span className="text-xs text-text-secondary font-body">
            {completed} of {total}
          </span>
        </div>
      </div>

      {/* Motivational message */}
      <motion.p
        key={getMessage()}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-sm font-heading font-bold text-text-secondary mt-2"
      >
        {getMessage()}
      </motion.p>
    </div>
  );
}
