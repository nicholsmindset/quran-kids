import { format, subDays, differenceInDays, parseISO, startOfDay } from 'date-fns';
import { DailyEntry, ChecklistItem, WeeklyStats } from '@/types';

/** Get today's date as YYYY-MM-DD in local timezone */
export function getToday(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

/** Format a date string for display */
export function formatDisplayDate(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, 'EEEE, MMMM d, yyyy');
}

/** Format short date */
export function formatShortDate(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, 'MMM d');
}

/** Get completion percentage for a day */
export function getCompletionPercentage(
  entry: DailyEntry | undefined,
  activeItems: ChecklistItem[]
): number {
  if (!entry || activeItems.length === 0) return 0;
  const completed = activeItems.filter(item => entry.completed[item.id]).length;
  return Math.round((completed / activeItems.length) * 100);
}

/** Get number of completed items for a day */
export function getCompletedCount(
  entry: DailyEntry | undefined,
  activeItems: ChecklistItem[]
): number {
  if (!entry) return 0;
  return activeItems.filter(item => entry.completed[item.id]).length;
}

/** Check if a day is fully completed */
export function isDayComplete(
  entry: DailyEntry | undefined,
  activeItems: ChecklistItem[]
): boolean {
  if (!entry || activeItems.length === 0) return false;
  return activeItems.every(item => entry.completed[item.id]);
}

/** Calculate current streak */
export function calculateStreak(
  entries: Record<string, DailyEntry>,
  activeItems: ChecklistItem[]
): { currentStreak: number; longestStreak: number; lastCompletedDate: string } {
  if (activeItems.length === 0) {
    return { currentStreak: 0, longestStreak: 0, lastCompletedDate: '' };
  }

  const today = startOfDay(new Date());
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  let lastCompletedDate = '';

  // Check from today going backwards
  for (let i = 0; i < 365; i++) {
    const checkDate = format(subDays(today, i), 'yyyy-MM-dd');
    const entry = entries[checkDate];

    if (isDayComplete(entry, activeItems)) {
      tempStreak++;
      if (i === 0 || (i === 1 && currentStreak === 0) || currentStreak > 0) {
        currentStreak = tempStreak;
      }
      if (!lastCompletedDate) {
        lastCompletedDate = checkDate;
      }
    } else {
      if (i === 0) {
        // Today not complete yet, check from yesterday
        continue;
      }
      // Streak broken
      if (tempStreak > longestStreak) longestStreak = tempStreak;
      if (currentStreak > 0) break;
      tempStreak = 0;
    }
  }

  if (tempStreak > longestStreak) longestStreak = tempStreak;

  return { currentStreak, longestStreak, lastCompletedDate };
}

/** Get weekly stats for the last 7 days */
export function getWeeklyStats(
  entries: Record<string, DailyEntry>,
  activeItems: ChecklistItem[]
): WeeklyStats {
  const today = new Date();
  const days: { date: string; percentage: number }[] = [];
  let perfectDays = 0;
  let totalCompleted = 0;
  const totalPossible = activeItems.length * 7;
  const categoryBreakdown: Record<string, { completed: number; total: number }> = {};

  // Initialize category breakdown
  const categories = Array.from(new Set(activeItems.map(item => item.category)));
  for (const cat of categories) {
    categoryBreakdown[cat] = { completed: 0, total: 0 };
  }

  for (let i = 6; i >= 0; i--) {
    const date = format(subDays(today, i), 'yyyy-MM-dd');
    const entry = entries[date];
    const percentage = getCompletionPercentage(entry, activeItems);
    const completed = getCompletedCount(entry, activeItems);

    days.push({ date, percentage });
    totalCompleted += completed;

    if (percentage === 100) perfectDays++;

    // Category breakdown
    for (const item of activeItems) {
      categoryBreakdown[item.category].total++;
      if (entry?.completed[item.id]) {
        categoryBreakdown[item.category].completed++;
      }
    }
  }

  return { days, perfectDays, totalCompleted, totalPossible, categoryBreakdown };
}

/** Generate a UUID */
export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

/** Approximate Hijri date conversion (simplified) */
export function toHijriDate(date: Date): string {
  // Simplified Hijri conversion using the known epoch
  // This is an approximation - for production, use a proper library
  const gregorianEpoch = new Date(622, 6, 16); // July 16, 622 CE (Julian)
  const daysDiff = differenceInDays(date, gregorianEpoch);
  const hijriDays = daysDiff - Math.floor(3 / 100 * Math.floor(daysDiff / 36524.25));

  const hijriYear = Math.floor((30 * hijriDays + 10646) / 10631);
  const daysInYear = hijriDays - Math.floor((10631 * hijriYear - 10617) / 30);
  const hijriMonth = Math.min(12, Math.ceil((daysInYear - 0.5) / 29.5));
  const hijriDay = Math.max(1, Math.ceil(daysInYear - 29.5 * (hijriMonth - 1)));

  const hijriMonths = [
    'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
    'Jumada al-Ula', 'Jumada al-Thani', 'Rajab', 'Shaban',
    'Ramadan', 'Shawwal', 'Dhul Qadah', 'Dhul Hijjah'
  ];

  const monthName = hijriMonths[Math.min(hijriMonth - 1, 11)] || 'Unknown';
  return `${hijriDay} ${monthName} ${hijriYear}`;
}

/** Get progress ring color based on percentage */
export function getProgressColor(percentage: number): string {
  if (percentage === 100) return '#FDCB6E'; // Gold
  if (percentage >= 61) return '#00B894'; // Green
  if (percentage >= 31) return '#FF9F43'; // Orange
  return '#FF6B6B'; // Red
}

/** Format time from ISO timestamp */
export function formatTime(isoString: string): string {
  const date = new Date(isoString);
  return format(date, 'h:mm a');
}
