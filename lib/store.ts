'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  UserProfile, ChecklistItem, DailyEntry, StreakData,
  Badge, Sticker, ParentSettings, WeeklyStats, StarEntry, Mood,
} from '@/types';
import { DEFAULT_ITEMS, BADGE_DEFINITIONS, MAX_ACTIVE_ITEMS } from './constants';
import {
  getToday, generateId, calculateStreak as calcStreak,
  getCompletionPercentage, isDayComplete, getWeeklyStats as calcWeeklyStats,
  getCompletedCount,
} from './utils';
import { checkBadgeConditions, awardSticker } from './badges';

interface AppStore {
  // Profile
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;

  // Checklist
  checklistItems: ChecklistItem[];
  toggleItem: (date: string, itemId: string) => void;
  addCustomItem: (item: Partial<ChecklistItem>) => void;
  removeCustomItem: (itemId: string) => void;
  reorderItems: (items: ChecklistItem[]) => void;
  toggleItemActive: (itemId: string) => void;

  // Daily Entries
  entries: Record<string, DailyEntry>;
  getEntry: (date: string) => DailyEntry;
  setMood: (date: string, mood: Mood) => void;

  // Streaks
  streak: StreakData;
  calculateStreak: () => void;

  // Rewards
  badges: Badge[];
  stickers: Sticker[];
  stars: StarEntry[];
  totalStars: number;
  checkAndAwardBadges: () => Badge[];

  // Parent
  parentSettings: ParentSettings;
  verifyPin: (pin: string) => boolean;
  setPin: (pin: string) => void;
  updateParentSettings: (settings: Partial<ParentSettings>) => void;

  // Helpers
  getActiveItems: () => ChecklistItem[];
  getCompletionPercentage: (date: string) => number;
  getWeeklyStats: () => WeeklyStats;
  resetAllData: () => void;
  exportData: () => string;
}

const initialParentSettings: ParentSettings = {
  pin: '',
  isPinSet: false,
  enableSounds: true,
  enableAnimations: true,
  customItems: [],
  dailyReminder: false,
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Profile
      profile: null,
      setProfile: (profile) => set({ profile }),

      // Checklist
      checklistItems: DEFAULT_ITEMS,

      toggleItem: (date, itemId) => {
        const state = get();
        const entry = state.entries[date] || { date, completed: {}, completedAt: {} };
        const isNowComplete = !entry.completed[itemId];
        const now = new Date().toISOString();

        const updatedEntry: DailyEntry = {
          ...entry,
          completed: { ...entry.completed, [itemId]: isNowComplete },
          completedAt: {
            ...entry.completedAt,
            ...(isNowComplete ? { [itemId]: now } : {}),
          },
        };

        // Remove completedAt if unchecking
        if (!isNowComplete) {
          delete updatedEntry.completedAt[itemId];
        }

        const newEntries = { ...state.entries, [date]: updatedEntry };

        // Check if day is now fully complete
        const activeItems = state.checklistItems.filter(i => i.isActive);
        const dayComplete = isDayComplete(updatedEntry, activeItems);

        let newStars = [...state.stars];
        let newStickers = [...state.stickers];

        // Award star if day just became complete
        if (dayComplete && !state.stars.find(s => s.date === date)) {
          newStars.push({ date, reason: `Completed all tasks on ${date}` });
          newStickers.push(awardSticker('Completed all tasks!'));
        }

        set({
          entries: newEntries,
          stars: newStars,
          stickers: newStickers,
          totalStars: newStars.length,
        });

        // Recalculate streak
        get().calculateStreak();
      },

      addCustomItem: (item) => {
        const state = get();
        const activeCount = state.checklistItems.filter(i => i.isActive).length;
        if (activeCount >= MAX_ACTIVE_ITEMS) return;

        const newItem: ChecklistItem = {
          id: generateId(),
          category: item.category || 'custom',
          label: item.label || 'New Item',
          labelAr: item.labelAr,
          icon: item.icon || '✨',
          isDefault: false,
          isActive: true,
          order: state.checklistItems.length + 1,
        };

        set({ checklistItems: [...state.checklistItems, newItem] });
      },

      removeCustomItem: (itemId) => {
        set(state => ({
          checklistItems: state.checklistItems.filter(
            i => !(i.id === itemId && !i.isDefault)
          ),
        }));
      },

      reorderItems: (items) => set({ checklistItems: items }),

      toggleItemActive: (itemId) => {
        set(state => ({
          checklistItems: state.checklistItems.map(item =>
            item.id === itemId ? { ...item, isActive: !item.isActive } : item
          ),
        }));
      },

      // Daily Entries
      entries: {},

      getEntry: (date) => {
        const state = get();
        return state.entries[date] || { date, completed: {}, completedAt: {} };
      },

      setMood: (date, mood) => {
        const state = get();
        const entry = state.entries[date] || { date, completed: {}, completedAt: {} };
        set({
          entries: {
            ...state.entries,
            [date]: { ...entry, mood },
          },
        });
      },

      // Streaks
      streak: { currentStreak: 0, longestStreak: 0, lastCompletedDate: '' },

      calculateStreak: () => {
        const state = get();
        const activeItems = state.checklistItems.filter(i => i.isActive);
        const streakData = calcStreak(state.entries, activeItems);
        set({ streak: streakData });
      },

      // Rewards
      badges: BADGE_DEFINITIONS.map(b => ({ ...b })),
      stickers: [],
      stars: [],
      totalStars: 0,

      checkAndAwardBadges: () => {
        const state = get();
        const activeItems = state.checklistItems.filter(i => i.isActive);
        const newBadges = checkBadgeConditions({
          entries: state.entries,
          activeItems,
          currentStreak: state.streak.currentStreak,
          stickers: state.stickers,
          badges: state.badges,
        });

        if (newBadges.length > 0) {
          const updatedBadges = state.badges.map(b => {
            const newlyUnlocked = newBadges.find(nb => nb.id === b.id);
            return newlyUnlocked || b;
          });

          // Award stickers for each new badge
          const newStickers = newBadges.map(b =>
            awardSticker(`Unlocked badge: ${b.name}`)
          );

          set({
            badges: updatedBadges,
            stickers: [...state.stickers, ...newStickers],
          });
        }

        return newBadges;
      },

      // Parent
      parentSettings: initialParentSettings,

      verifyPin: (pin) => {
        // PIN is stored as a hash; async verification handled in PinGate component
        return get().parentSettings.pin === pin;
      },

      setPin: (pin) => {
        // Expects pre-hashed PIN from the PinGate component
        set(state => ({
          parentSettings: { ...state.parentSettings, pin, isPinSet: true },
        }));
      },

      updateParentSettings: (settings) => {
        set(state => ({
          parentSettings: { ...state.parentSettings, ...settings },
        }));
      },

      // Helpers
      getActiveItems: () => {
        return get().checklistItems.filter(i => i.isActive);
      },

      getCompletionPercentage: (date) => {
        const state = get();
        const activeItems = state.checklistItems.filter(i => i.isActive);
        const entry = state.entries[date];
        return getCompletionPercentage(entry, activeItems);
      },

      getWeeklyStats: () => {
        const state = get();
        const activeItems = state.checklistItems.filter(i => i.isActive);
        return calcWeeklyStats(state.entries, activeItems);
      },

      resetAllData: () => {
        set({
          profile: null,
          checklistItems: DEFAULT_ITEMS,
          entries: {},
          streak: { currentStreak: 0, longestStreak: 0, lastCompletedDate: '' },
          badges: BADGE_DEFINITIONS.map(b => ({ ...b })),
          stickers: [],
          stars: [],
          totalStars: 0,
          parentSettings: initialParentSettings,
        });
      },

      exportData: () => {
        try {
          const state = get();
          return JSON.stringify({
            profile: state.profile,
            checklistItems: state.checklistItems,
            entries: state.entries,
            streak: state.streak,
            badges: state.badges,
            stickers: state.stickers,
            stars: state.stars,
            parentSettings: { ...state.parentSettings, pin: '****' },
            exportedAt: new Date().toISOString(),
          }, null, 2);
        } catch (error) {
          console.error('Export failed:', error);
          return '{"error": "Export failed"}';
        }
      },
    }),
    {
      name: 'ibadah-checklist-storage',
      storage: createJSONStorage(() => {
        if (typeof window === 'undefined') {
          // SSR fallback
          return { getItem: () => null, setItem: () => {}, removeItem: () => {} };
        }
        return {
          getItem: (key: string) => {
            try { return localStorage.getItem(key); }
            catch (e) { console.warn('localStorage read failed:', e); return null; }
          },
          setItem: (key: string, value: string) => {
            try { localStorage.setItem(key, value); }
            catch (e) { console.warn('localStorage write failed (quota exceeded?):', e); }
          },
          removeItem: (key: string) => {
            try { localStorage.removeItem(key); }
            catch (e) { console.warn('localStorage remove failed:', e); }
          },
        };
      }),
      partialize: (state) => ({
        profile: state.profile,
        checklistItems: state.checklistItems,
        entries: state.entries,
        streak: state.streak,
        badges: state.badges,
        stickers: state.stickers,
        stars: state.stars,
        totalStars: state.totalStars,
        parentSettings: state.parentSettings,
      }),
    }
  )
);
