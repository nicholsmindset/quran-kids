'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { getToday, getCompletionPercentage, getCompletedCount, isDayComplete } from '@/lib/utils';
import { MOOD_OPTIONS } from '@/lib/constants';
import Header from '@/components/layout/Header';
import DailyProgress from '@/components/checklist/DailyProgress';
import ChecklistGroup from '@/components/checklist/ChecklistGroup';
import CompletionCelebration from '@/components/checklist/CompletionCelebration';
import EmptyState from '@/components/ui/EmptyState';
import { Mood } from '@/types';

export default function TodayPage() {
  const today = getToday();
  const profile = useAppStore((s) => s.profile);
  const checklistItems = useAppStore((s) => s.checklistItems);
  const entries = useAppStore((s) => s.entries);
  const streak = useAppStore((s) => s.streak);
  const toggleItem = useAppStore((s) => s.toggleItem);
  const setMood = useAppStore((s) => s.setMood);
  const checkAndAwardBadges = useAppStore((s) => s.checkAndAwardBadges);
  const calculateStreak = useAppStore((s) => s.calculateStreak);

  const [showCelebration, setShowCelebration] = useState(false);
  const [hasShownCelebration, setHasShownCelebration] = useState(false);

  const activeItems = useMemo(
    () => checklistItems.filter((i) => i.isActive),
    [checklistItems]
  );
  const entry = entries[today] || { date: today, completed: {}, completedAt: {} };
  const percentage = getCompletionPercentage(entry, activeItems);
  const completed = getCompletedCount(entry, activeItems);
  const dayComplete = isDayComplete(entry, activeItems);

  // Group items by category
  const grouped = useMemo(() => {
    const groups: Record<string, typeof activeItems> = {};
    for (const item of activeItems) {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    }
    return groups;
  }, [activeItems]);

  // Category order
  const categoryOrder = ['salah', 'quran', 'dua', 'dhikr', 'good_deeds', 'custom'];

  useEffect(() => {
    if (dayComplete && !hasShownCelebration) {
      setShowCelebration(true);
      setHasShownCelebration(true);
      checkAndAwardBadges();
    }
  }, [dayComplete, hasShownCelebration, checkAndAwardBadges]);

  // Reset celebration flag when date changes
  useEffect(() => {
    setHasShownCelebration(false);
  }, [today]);

  const handleToggle = useCallback(
    (itemId: string) => {
      toggleItem(today, itemId);
    },
    [toggleItem, today]
  );

  const handleMood = useCallback(
    (mood: string) => {
      setMood(today, mood as Mood);
    },
    [setMood, today]
  );

  if (activeItems.length === 0) {
    return (
      <div className="pb-20">
        <Header />
        <EmptyState
          title="No items in your checklist!"
          description="Ask your parent to add some items in the Parent section."
          expression="sleeping"
        />
      </div>
    );
  }

  return (
    <div className="pb-24">
      <Header />

      {/* Progress ring */}
      <DailyProgress
        percentage={percentage}
        completed={completed}
        total={activeItems.length}
      />

      {/* Encouragement text */}
      {completed === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center px-4 mb-4"
        >
          <p className="text-text-secondary font-body">
            Bismillah! A new day, a new chance to do good! 💪
          </p>
        </motion.div>
      )}

      {/* Checklist groups */}
      <div className="px-4">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.05 },
            },
          }}
        >
          {categoryOrder
            .filter((cat) => grouped[cat])
            .map((cat) => (
              <ChecklistGroup
                key={cat}
                category={cat}
                items={grouped[cat]}
                entry={entry}
                onToggle={handleToggle}
              />
            ))}
        </motion.div>
      </div>

      {/* Mood selector */}
      <div className="px-4 mt-6 pb-4">
        <p className="text-sm font-heading font-semibold text-text-secondary mb-2 text-center">
          How are you feeling today?
        </p>
        <div className="flex justify-center gap-3">
          {MOOD_OPTIONS.map((mood) => (
            <motion.button
              key={mood.value}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleMood(mood.value)}
              className={`
                flex flex-col items-center px-3 py-2 rounded-kid-lg transition-colors
                ${entry.mood === mood.value ? 'bg-primary/10 ring-2 ring-primary' : 'bg-gray-50'}
              `}
            >
              <span className="text-2xl">{mood.emoji}</span>
              <span className="text-xs text-text-secondary mt-0.5">{mood.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Celebration */}
      <CompletionCelebration
        isVisible={showCelebration}
        onDismiss={() => setShowCelebration(false)}
        name={profile?.name || 'Friend'}
        streakCount={streak.currentStreak}
      />
    </div>
  );
}
