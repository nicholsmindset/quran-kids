'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import ChecklistCard from './ChecklistCard';
import { ChecklistItem, DailyEntry } from '@/types';
import { CATEGORY_INFO } from '@/lib/constants';

interface ChecklistGroupProps {
  category: string;
  items: ChecklistItem[];
  entry: DailyEntry;
  onToggle: (itemId: string) => void;
}

export default function ChecklistGroup({
  category,
  items,
  entry,
  onToggle,
}: ChecklistGroupProps) {
  const [isOpen, setIsOpen] = useState(true);
  const info = CATEGORY_INFO[category] || { label: category, icon: '📋', color: '#6C5CE7' };
  const completedCount = items.filter(item => entry.completed[item.id]).length;

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`${info.label} — ${completedCount} of ${items.length} completed`}
        className="flex items-center justify-between w-full px-3 py-2 rounded-kid hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">{info.icon}</span>
          <span className="font-heading font-bold text-text-primary text-base">
            {info.label}
          </span>
          <span className="text-sm text-text-secondary font-body">
            {completedCount}/{items.length}
          </span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 0 : -90 }}>
          <ChevronDown size={20} className="text-text-secondary" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pl-2 space-y-1 mt-1">
              {items.map((item) => (
                <ChecklistCard
                  key={item.id}
                  item={item}
                  checked={!!entry.completed[item.id]}
                  completedAt={entry.completedAt[item.id]}
                  onToggle={() => onToggle(item.id)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
