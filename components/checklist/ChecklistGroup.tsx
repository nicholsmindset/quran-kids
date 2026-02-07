'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import ChecklistCard from './ChecklistCard';
import { ChecklistItem, DailyEntry } from '@/types';
import { CATEGORY_INFO } from '@/lib/constants';

interface ChecklistGroupProps {
  category: string;
  items: ChecklistItem[];
  entry: DailyEntry;
  onToggle: (itemId: string) => void;
}

export default function ChecklistGroup({ category, items, entry, onToggle }: ChecklistGroupProps) {
  const [isOpen, setIsOpen] = useState(true);
  const info = CATEGORY_INFO[category] || { label: category, icon: '📋', color: '#6C5CE7', gradient: 'from-gray-100 to-gray-50' };
  const completedCount = items.filter(item => entry.completed[item.id]).length;
  const allDone = completedCount === items.length;

  return (
    <div className={`mb-4 category-${category} rounded-kid-xl overflow-hidden bg-white/40`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between w-full px-4 py-3 transition-colors bg-gradient-to-r ${info.gradient} hover:opacity-90`}
      >
        <div className="flex items-center gap-2.5">
          <span className="text-xl">{info.icon}</span>
          <span className="font-heading font-bold text-text-primary text-base">
            {info.label}
          </span>
          <div className={`
            flex items-center gap-1 px-2 py-0.5 rounded-pill text-xs font-heading font-bold
            ${allDone ? 'bg-secondary/15 text-secondary' : 'bg-gray-200/60 text-text-secondary'}
          `}>
            {allDone && <Check size={10} strokeWidth={3} />}
            {completedCount}/{items.length}
          </div>
        </div>
        <motion.div animate={{ rotate: isOpen ? 0 : -90 }} transition={{ duration: 0.2 }}>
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
            <div className="px-2 pb-2 space-y-1 mt-1">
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
