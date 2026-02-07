import { DailyEntry, ChecklistItem, Badge, Sticker } from '@/types';
import { BADGE_DEFINITIONS, STICKER_REWARDS } from './constants';
import { isDayComplete, generateId } from './utils';
import { format, subDays } from 'date-fns';

interface BadgeCheckContext {
  entries: Record<string, DailyEntry>;
  activeItems: ChecklistItem[];
  currentStreak: number;
  stickers: Sticker[];
  badges: Badge[];
}

/** Check all badge conditions and return newly unlocked badges */
export function checkBadgeConditions(ctx: BadgeCheckContext): Badge[] {
  const newBadges: Badge[] = [];
  const now = new Date().toISOString();

  for (const badgeDef of BADGE_DEFINITIONS) {
    // Skip already unlocked
    const existing = ctx.badges.find(b => b.id === badgeDef.id);
    if (existing?.unlockedAt) continue;

    let earned = false;

    switch (badgeDef.id) {
      case 'first_day':
        earned = Object.values(ctx.entries).some(entry =>
          isDayComplete(entry, ctx.activeItems)
        );
        break;

      case 'streak_3':
        earned = ctx.currentStreak >= 3;
        break;

      case 'streak_7':
        earned = ctx.currentStreak >= 7;
        break;

      case 'streak_30':
        earned = ctx.currentStreak >= 30;
        break;

      case 'salah_perfect': {
        // Check all currently active salah items (not hardcoded to 5)
        const salahItems = ctx.activeItems.filter(i => i.category === 'salah');
        if (salahItems.length > 0) {
          earned = Object.values(ctx.entries).some(entry =>
            salahItems.every(item => entry.completed[item.id])
          );
        }
        break;
      }

      case 'quran_week': {
        // Require ALL active quran items each day (not just `some`)
        const quranItems = ctx.activeItems.filter(i => i.category === 'quran');
        if (quranItems.length > 0) {
          let consecutiveQuranDays = 0;
          const today = new Date();
          for (let i = 0; i < 30; i++) {
            const date = format(subDays(today, i), 'yyyy-MM-dd');
            const entry = ctx.entries[date];
            if (entry && quranItems.every(item => entry.completed[item.id])) {
              consecutiveQuranDays++;
              if (consecutiveQuranDays >= 7) { earned = true; break; }
            } else {
              consecutiveQuranDays = 0;
            }
          }
        }
        break;
      }

      case 'dua_master': {
        // Check only currently active dua items
        const duaItems = ctx.activeItems.filter(i => i.category === 'dua');
        if (duaItems.length > 0) {
          let consecutiveDuaDays = 0;
          const today = new Date();
          for (let i = 0; i < 30; i++) {
            const date = format(subDays(today, i), 'yyyy-MM-dd');
            const entry = ctx.entries[date];
            if (entry && duaItems.every(item => entry.completed[item.id])) {
              consecutiveDuaDays++;
              if (consecutiveDuaDays >= 5) { earned = true; break; }
            } else {
              consecutiveDuaDays = 0;
            }
          }
        }
        break;
      }

      case 'kind_heart': {
        const goodDeedItems = ctx.activeItems.filter(i => i.category === 'good_deeds');
        let totalGoodDeeds = 0;
        for (const entry of Object.values(ctx.entries)) {
          for (const item of goodDeedItems) {
            if (entry.completed[item.id]) totalGoodDeeds++;
          }
          if (totalGoodDeeds >= 10) break; // Early exit
        }
        earned = totalGoodDeeds >= 10;
        break;
      }

      case 'early_bird': {
        // Check any active salah item completed before 7 AM (not just hardcoded 'fajr')
        const salahItems = ctx.activeItems.filter(i => i.category === 'salah');
        let earlyDays = 0;
        for (const entry of Object.values(ctx.entries)) {
          const hasEarlySalah = salahItems.some(item => {
            const time = entry.completedAt[item.id];
            if (!time) return false;
            return new Date(time).getHours() < 7;
          });
          if (hasEarlySalah) earlyDays++;
          if (earlyDays >= 3) break; // Early exit
        }
        earned = earlyDays >= 3;
        break;
      }

      case 'sticker_collector':
        earned = ctx.stickers.length >= 20;
        break;
    }

    if (earned) {
      newBadges.push({ ...badgeDef, unlockedAt: now });
    }
  }

  return newBadges;
}

/** Award a random sticker */
export function awardSticker(reason: string): Sticker {
  const emoji = STICKER_REWARDS[Math.floor(Math.random() * STICKER_REWARDS.length)];
  return {
    id: generateId(),
    emoji,
    earnedAt: new Date().toISOString(),
    reason,
  };
}
