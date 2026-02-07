export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  age: number;
  createdAt: string;
}

export type ChecklistCategory = 'salah' | 'quran' | 'dua' | 'dhikr' | 'good_deeds' | 'custom';

export interface ChecklistItem {
  id: string;
  category: ChecklistCategory;
  label: string;
  labelAr?: string;
  icon: string;
  isDefault: boolean;
  isActive: boolean;
  order: number;
}

export type Mood = 'great' | 'good' | 'okay' | 'tired';

export interface DailyEntry {
  date: string;
  completed: Record<string, boolean>;
  completedAt: Record<string, string>;
  notes?: string;
  mood?: Mood;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string;
}

export interface Badge {
  id: string;
  name: string;
  nameAr?: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  condition: string;
}

export interface Sticker {
  id: string;
  emoji: string;
  earnedAt: string;
  reason: string;
}

export interface ParentSettings {
  pin: string;
  isPinSet: boolean;
  enableSounds: boolean;
  enableAnimations: boolean;
  customItems: ChecklistItem[];
  dailyReminder: boolean;
  reminderTime?: string;
}

export interface WeeklyStats {
  days: { date: string; percentage: number }[];
  perfectDays: number;
  totalCompleted: number;
  totalPossible: number;
  categoryBreakdown: Record<string, { completed: number; total: number }>;
}

export interface StarEntry {
  date: string;
  reason: string;
}
