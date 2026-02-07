'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import BadgeCard from '@/components/rewards/BadgeCard';
import StickerGrid from '@/components/rewards/StickerGrid';
import StarCounter from '@/components/rewards/StarCounter';
import StreakFire from '@/components/rewards/StreakFire';
import Modal from '@/components/ui/Modal';
import { Badge } from '@/types';
import { format, parseISO } from 'date-fns';

type Tab = 'stars' | 'badges' | 'stickers';

export default function RewardsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('stars');
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);

  const stars = useAppStore((s) => s.stars);
  const totalStars = useAppStore((s) => s.totalStars);
  const badges = useAppStore((s) => s.badges);
  const stickers = useAppStore((s) => s.stickers);
  const streak = useAppStore((s) => s.streak);

  const tabs: { value: Tab; label: string; icon: string }[] = [
    { value: 'stars', label: 'Stars', icon: '⭐' },
    { value: 'badges', label: 'Badges', icon: '🏅' },
    { value: 'stickers', label: 'Stickers', icon: '🎨' },
  ];

  return (
    <div className="pb-20">
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-2xl font-heading font-bold text-text-primary">
          🏆 Rewards
        </h1>
      </div>

      {/* Tab bar */}
      <div className="flex gap-2 px-4 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`
              flex-1 py-2.5 rounded-pill font-heading font-semibold text-sm transition-colors
              ${activeTab === tab.value
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-text-secondary'
              }
            `}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {activeTab === 'stars' && (
          <div>
            <StarCounter count={totalStars} />
            <StreakFire streak={streak.currentStreak} longestStreak={streak.longestStreak} />

            {/* Star history */}
            <div className="px-4 mt-4">
              <h3 className="font-heading font-bold text-text-primary mb-2">History</h3>
              {stars.length === 0 ? (
                <p className="text-sm text-text-secondary text-center py-4">
                  Complete all tasks in a day to earn your first star!
                </p>
              ) : (
                <div className="space-y-2">
                  {[...stars].reverse().slice(0, 20).map((star, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 py-2 px-3 bg-accent/5 rounded-kid"
                    >
                      <span className="text-lg">⭐</span>
                      <div>
                        <span className="text-sm font-body text-text-primary">+1 Star</span>
                        <span className="text-xs text-text-secondary ml-2">
                          {format(parseISO(star.date), 'MMM d, yyyy')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'badges' && (
          <div className="px-4">
            <div className="grid grid-cols-3 gap-3">
              {badges.map((badge) => (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  onClick={() => setSelectedBadge(badge)}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'stickers' && <StickerGrid stickers={stickers} />}
      </motion.div>

      {/* Badge detail modal */}
      <Modal
        isOpen={!!selectedBadge}
        onClose={() => setSelectedBadge(null)}
        title={selectedBadge?.unlockedAt ? selectedBadge.name : 'Locked Badge'}
      >
        {selectedBadge && (
          <div className="text-center py-4">
            <motion.div
              className="text-6xl mb-4"
              animate={selectedBadge.unlockedAt ? { scale: [1, 1.2, 1] } : {}}
              transition={{ repeat: 2, duration: 0.5 }}
            >
              {selectedBadge.unlockedAt ? selectedBadge.icon : '🔒'}
            </motion.div>
            <h3 className="text-xl font-heading font-bold text-text-primary">
              {selectedBadge.unlockedAt ? selectedBadge.name : '???'}
            </h3>
            <p className="text-text-secondary font-body mt-2">
              {selectedBadge.description}
            </p>
            {selectedBadge.unlockedAt ? (
              <p className="text-sm text-secondary font-heading font-semibold mt-3">
                Earned on {format(parseISO(selectedBadge.unlockedAt), 'MMMM d, yyyy')}
              </p>
            ) : (
              <p className="text-sm text-accent-dark font-heading font-semibold mt-3">
                Keep going! {selectedBadge.condition} to unlock!
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
