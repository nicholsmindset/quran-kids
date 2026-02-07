'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  format, startOfMonth, endOfMonth, eachDayOfInterval,
  isSameMonth, isToday, isFuture, getDay, subMonths, addMonths,
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { getCompletionPercentage } from '@/lib/utils';

interface MonthViewProps {
  onDayClick: (date: string) => void;
}

function getDotColor(percentage: number): string {
  if (percentage === 100) return '#00B894'; // Green
  if (percentage >= 50) return '#FDCB6E'; // Yellow
  if (percentage > 0) return '#FF6B6B'; // Red
  return '#DDD'; // Grey
}

export default function MonthView({ onDayClick }: MonthViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const entries = useAppStore((s) => s.entries);
  const activeItems = useAppStore((s) => s.getActiveItems());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDayOfWeek = getDay(monthStart);

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Month stats
  let perfectDays = 0;
  let partialDays = 0;
  for (const day of days) {
    if (isFuture(day)) continue;
    const dateStr = format(day, 'yyyy-MM-dd');
    const entry = entries[dateStr];
    const pct = getCompletionPercentage(entry, activeItems);
    if (pct === 100) perfectDays++;
    else if (pct > 0) partialDays++;
  }

  return (
    <div>
      {/* Month navigation */}
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <ChevronLeft size={24} className="text-text-primary" />
        </button>
        <h2 className="text-lg font-heading font-bold text-text-primary">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="p-2 rounded-full hover:bg-gray-100"
          disabled={isSameMonth(currentMonth, new Date())}
        >
          <ChevronRight
            size={24}
            className={isSameMonth(currentMonth, new Date()) ? 'text-gray-300' : 'text-text-primary'}
          />
        </button>
      </div>

      {/* Day names */}
      <div className="grid grid-cols-7 gap-1 px-2 mb-1">
        {dayNames.map((name) => (
          <div key={name} className="text-center text-xs text-text-secondary font-heading font-semibold py-1">
            {name}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={format(currentMonth, 'yyyy-MM')}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="grid grid-cols-7 gap-1 px-2"
        >
          {/* Empty cells for offset */}
          {Array.from({ length: startDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {/* Day cells */}
          {days.map((day) => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const entry = entries[dateStr];
            const percentage = isFuture(day)
              ? -1
              : getCompletionPercentage(entry, activeItems);
            const today = isToday(day);

            return (
              <button
                key={dateStr}
                onClick={() => !isFuture(day) && onDayClick(dateStr)}
                disabled={isFuture(day)}
                className={`
                  aspect-square flex flex-col items-center justify-center rounded-kid
                  relative transition-colors
                  ${today ? 'ring-2 ring-primary' : ''}
                  ${isFuture(day) ? 'opacity-30' : 'hover:bg-gray-50'}
                `}
              >
                <span className={`text-sm font-heading ${today ? 'font-bold text-primary' : 'text-text-primary'}`}>
                  {format(day, 'd')}
                </span>
                {!isFuture(day) && percentage >= 0 && (
                  <div
                    className="w-2 h-2 rounded-full mt-0.5"
                    style={{ backgroundColor: getDotColor(percentage) }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Monthly summary */}
      <div className="mt-4 mx-4 p-3 bg-primary/5 rounded-kid-lg">
        <p className="text-sm font-heading text-text-primary text-center">
          This month: <span className="font-bold text-secondary">{perfectDays} perfect days</span>
          {' | '}
          <span className="font-bold text-accent-dark">{partialDays} partial days</span>
        </p>
      </div>
    </div>
  );
}
