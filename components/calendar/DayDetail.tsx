'use client';

import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { useAppStore } from '@/lib/store';
import { getCompletionPercentage, getCompletedCount } from '@/lib/utils';
import { MOOD_OPTIONS } from '@/lib/constants';
import Modal from '@/components/ui/Modal';

interface DayDetailProps {
  date: string | null;
  onClose: () => void;
}

export default function DayDetail({ date, onClose }: DayDetailProps) {
  const entries = useAppStore((s) => s.entries);
  const activeItems = useAppStore((s) => s.getActiveItems());

  if (!date) return null;

  const entry = entries[date];
  const percentage = getCompletionPercentage(entry, activeItems);
  const completed = getCompletedCount(entry, activeItems);
  const mood = entry?.mood;
  const moodInfo = MOOD_OPTIONS.find(m => m.value === mood);

  return (
    <Modal isOpen={!!date} onClose={onClose} title={format(parseISO(date), 'EEEE, MMM d')}>
      <div className="space-y-4">
        {/* Progress summary */}
        <div className="text-center py-2">
          <span className="text-3xl font-heading font-bold" style={{
            color: percentage === 100 ? '#00B894' : percentage >= 50 ? '#FDCB6E' : '#FF6B6B'
          }}>
            {percentage}%
          </span>
          <p className="text-sm text-text-secondary mt-1">
            {completed} of {activeItems.length} completed
          </p>
          {moodInfo && (
            <p className="text-sm text-text-secondary mt-1">
              Mood: {moodInfo.emoji} {moodInfo.label}
            </p>
          )}
        </div>

        {/* Items list */}
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {activeItems.map((item) => {
            const isChecked = entry?.completed[item.id];
            return (
              <div
                key={item.id}
                className={`flex items-center gap-3 px-3 py-2 rounded-kid ${
                  isChecked ? 'bg-secondary/5' : 'bg-gray-50'
                }`}
              >
                <span className={`text-lg ${isChecked ? '' : 'opacity-40'}`}>
                  {isChecked ? '✅' : '⬜'}
                </span>
                <span className={`text-sm font-body ${
                  isChecked ? 'text-text-primary' : 'text-text-secondary'
                }`}>
                  {item.icon} {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
