import { ChecklistItem, Badge } from '@/types';

export const DEFAULT_ITEMS: ChecklistItem[] = [
  // Salah (5 daily prayers)
  { id: 'fajr', category: 'salah', label: 'Fajr Prayer', labelAr: 'صلاة الفجر', icon: '🌅', isDefault: true, isActive: true, order: 1 },
  { id: 'dhuhr', category: 'salah', label: 'Dhuhr Prayer', labelAr: 'صلاة الظهر', icon: '☀️', isDefault: true, isActive: true, order: 2 },
  { id: 'asr', category: 'salah', label: 'Asr Prayer', labelAr: 'صلاة العصر', icon: '🌤️', isDefault: true, isActive: true, order: 3 },
  { id: 'maghrib', category: 'salah', label: 'Maghrib Prayer', labelAr: 'صلاة المغرب', icon: '🌇', isDefault: true, isActive: true, order: 4 },
  { id: 'isha', category: 'salah', label: 'Isha Prayer', labelAr: 'صلاة العشاء', icon: '🌙', isDefault: true, isActive: true, order: 5 },

  // Quran
  { id: 'quran_read', category: 'quran', label: 'Read Quran', labelAr: 'قراءة القرآن', icon: '📖', isDefault: true, isActive: true, order: 6 },
  { id: 'quran_memorize', category: 'quran', label: 'Memorize Ayah', labelAr: 'حفظ آية', icon: '🧠', isDefault: true, isActive: true, order: 7 },

  // Duas
  { id: 'dua_morning', category: 'dua', label: 'Morning Dua', labelAr: 'أذكار الصباح', icon: '🤲', isDefault: true, isActive: true, order: 8 },
  { id: 'dua_evening', category: 'dua', label: 'Evening Dua', labelAr: 'أذكار المساء', icon: '🌜', isDefault: true, isActive: true, order: 9 },
  { id: 'dua_before_sleep', category: 'dua', label: 'Dua Before Sleep', labelAr: 'دعاء النوم', icon: '😴', isDefault: true, isActive: true, order: 10 },
  { id: 'bismillah_food', category: 'dua', label: 'Bismillah Before Eating', labelAr: 'بسم الله', icon: '🍽️', isDefault: true, isActive: true, order: 11 },

  // Dhikr
  { id: 'dhikr', category: 'dhikr', label: 'Daily Dhikr', labelAr: 'الذكر', icon: '📿', isDefault: true, isActive: true, order: 12 },

  // Good Deeds
  { id: 'good_deed', category: 'good_deeds', label: 'Did a Good Deed', labelAr: 'عمل صالح', icon: '⭐', isDefault: true, isActive: true, order: 13 },
  { id: 'helped_someone', category: 'good_deeds', label: 'Helped Someone', labelAr: 'ساعدت أحداً', icon: '🤝', isDefault: true, isActive: true, order: 14 },
  { id: 'said_salam', category: 'good_deeds', label: 'Said Salam', labelAr: 'السلام عليكم', icon: '👋', isDefault: true, isActive: true, order: 15 },
];

export const BADGE_DEFINITIONS: Badge[] = [
  { id: 'first_day', name: 'First Step', description: 'Complete your first full day', icon: '🌟', condition: '1 day completed' },
  { id: 'streak_3', name: 'Three in a Row!', description: '3-day streak', icon: '🔥', condition: '3 consecutive days' },
  { id: 'streak_7', name: 'Super Week', description: '7-day streak', icon: '💪', condition: '7 consecutive days' },
  { id: 'streak_30', name: 'Monthly Champion', description: '30-day streak', icon: '🏆', condition: '30 consecutive days' },
  { id: 'salah_perfect', name: 'Salah Star', description: 'All 5 prayers in one day', icon: '🕌', condition: 'All 5 salah in a day' },
  { id: 'quran_week', name: 'Quran Explorer', description: 'Read Quran 7 days in a row', icon: '📚', condition: '7 days Quran reading' },
  { id: 'dua_master', name: 'Dua Master', description: 'All duas checked for 5 days', icon: '🤲', condition: '5 days all duas' },
  { id: 'kind_heart', name: 'Kind Heart', description: '10 good deeds recorded', icon: '💝', condition: '10 good deeds total' },
  { id: 'early_bird', name: 'Early Bird', description: 'Complete a prayer before 7 AM for 3 days', icon: '🐦', condition: '3 early prayer checks' },
  { id: 'sticker_collector', name: 'Sticker Collector', description: 'Earn 20 stickers', icon: '🎨', condition: '20 stickers collected' },
];

export const MAX_ACTIVE_ITEMS = 25;

export const AVATAR_OPTIONS = ['🧒', '👧', '👦', '🧕', '🧔', '👶', '🦁', '🌟', '🦋', '🌺', '🐱', '🚀'];

export const MOOD_OPTIONS: { value: string; emoji: string; label: string }[] = [
  { value: 'great', emoji: '😊', label: 'Great' },
  { value: 'good', emoji: '🙂', label: 'Good' },
  { value: 'okay', emoji: '😐', label: 'Okay' },
  { value: 'tired', emoji: '😴', label: 'Tired' },
];

export const STICKER_REWARDS = [
  '🌟', '⭐', '🎉', '🎊', '🏅', '🥇', '💎', '🌈', '🦄', '🌸',
  '🎁', '🎀', '🌺', '🦋', '🐝', '🌻', '🍀', '🎯', '🚀', '💫',
  '🌙', '☀️', '🌠', '💡', '🎨', '🎭', '🎪', '🎵', '🎶', '🦅',
];

export const CATEGORY_INFO: Record<string, { label: string; icon: string; color: string }> = {
  salah: { label: 'Salah', icon: '🕌', color: '#6C5CE7' },
  quran: { label: 'Quran', icon: '📖', color: '#00B894' },
  dua: { label: 'Duas', icon: '🤲', color: '#FDCB6E' },
  dhikr: { label: 'Dhikr', icon: '📿', color: '#FF9F43' },
  good_deeds: { label: 'Good Deeds', icon: '⭐', color: '#FF6B6B' },
  custom: { label: 'Custom', icon: '✨', color: '#A29BFE' },
};
