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

export default function ChecklistCard({ item, checked, completedAt, onToggle }: ChecklistCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ x: 2 }}
      className={`
        flex items-center gap-3 p-3 rounded-kid-lg transition-all duration-300 border
        ${checked
          ? 'bg-gradient-to-r from-secondary/8 to-emerald-50/50 border-secondary/20'
          : 'bg-white/70 border-transparent hover:bg-white/90 hover:shadow-sm'
        }
      `}
    >
      <Checkbox checked={checked} onChange={onToggle} size={48} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <motion.span
            className="text-xl"
            animate={checked ? { scale: [1, 1.3, 1], rotate: [0, 10, 0] } : {}}
            transition={{ duration: 0.3 }}
          >
            {item.icon}
          </motion.span>
          <span className={`font-heading font-semibold text-base transition-all duration-300 ${
            checked ? 'text-secondary line-through decoration-secondary/40' : 'text-text-primary'
          }`}>
            {item.label}
          </span>
        </div>
        {item.labelAr && (
          <p className="text-sm text-text-secondary/60 font-arabic mt-0.5 ml-8" dir="rtl">
            {item.labelAr}
          </p>
        )}
      </div>
      {checked && completedAt && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-1 bg-secondary/10 px-2 py-0.5 rounded-pill"
        >
          <span className="text-[10px] text-secondary font-heading font-semibold whitespace-nowrap">
            ✓ {formatTime(completedAt)}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
