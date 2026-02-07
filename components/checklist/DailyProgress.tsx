'use client';

import { motion } from 'framer-motion';
import { getProgressColor } from '@/lib/utils';

interface DailyProgressProps {
  percentage: number;
  completed: number;
  total: number;
}

export default function DailyProgress({ percentage, completed, total }: DailyProgressProps) {
  const size = 140;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const color = getProgressColor(percentage);

  return (
    <div className="flex justify-center py-4">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#F0F0F0"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            key={completed}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            className="text-2xl font-heading font-bold text-text-primary"
          >
            {completed}/{total}
          </motion.span>
          <span className="text-xs text-text-secondary font-body">completed</span>
        </div>
      </div>
    </div>
  );
}
