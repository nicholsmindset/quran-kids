'use client';

import { motion } from 'framer-motion';
import Checkbox from '@/components/ui/Checkbox';
import { ChecklistItem } from '@/types';
import { formatTime } from '@/lib/utils';

interface ChecklistCardProps {
  item: ChecklistItem;
  checked: boolean;
  completedAt?: string;
  onToggle: () => void;
}

export default function ChecklistCard({
  item,
  checked,
  completedAt,
  onToggle,
}: ChecklistCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
        flex items-center gap-3 p-3 rounded-kid-lg transition-colors duration-300
        ${checked ? 'bg-secondary/5' : 'bg-white'}
      `}
    >
      <Checkbox checked={checked} onChange={onToggle} size={48} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xl">{item.icon}</span>
          <span
            className={`font-heading font-semibold text-base transition-colors duration-300 ${
              checked ? 'text-text-secondary line-through' : 'text-text-primary'
            }`}
          >
            {item.label}
          </span>
        </div>
        {item.labelAr && (
          <p className="text-sm text-text-secondary font-arabic mt-0.5 ml-8" dir="rtl">
            {item.labelAr}
          </p>
        )}
      </div>
      {checked && completedAt && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xs text-secondary font-body whitespace-nowrap"
        >
          ✓ {formatTime(completedAt)}
        </motion.span>
      )}
    </motion.div>
  );
}
