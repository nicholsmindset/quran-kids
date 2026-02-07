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
  { id: 'early_bird', name: 'Early Bird', description: 'Check Fajr before 7 AM for 3 days', icon: '🐦', condition: '3 early Fajr checks' },
  { id: 'sticker_collector', name: 'Sticker Collector', description: 'Earn 20 stickers', icon: '🎨', condition: '20 stickers collected' },
];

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

export const CATEGORY_INFO: Record<string, { label: string; icon: string; color: string; gradient: string }> = {
  salah: { label: 'Salah', icon: '🕌', color: '#6C5CE7', gradient: 'from-purple-500/10 to-indigo-500/5' },
  quran: { label: 'Quran', icon: '📖', color: '#00B894', gradient: 'from-emerald-500/10 to-teal-500/5' },
  dua: { label: 'Duas', icon: '🤲', color: '#FDCB6E', gradient: 'from-amber-400/10 to-yellow-400/5' },
  dhikr: { label: 'Dhikr', icon: '📿', color: '#FF9F43', gradient: 'from-orange-400/10 to-amber-400/5' },
  good_deeds: { label: 'Good Deeds', icon: '⭐', color: '#FF6B6B', gradient: 'from-rose-400/10 to-pink-400/5' },
  custom: { label: 'Custom', icon: '✨', color: '#A29BFE', gradient: 'from-violet-400/10 to-purple-400/5' },
};

export const DAILY_QUOTES = [
  { text: 'The best of you are those who learn the Quran and teach it.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'Whoever follows a path in pursuit of knowledge, Allah will make easy for him a path to Paradise.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'Do not belittle any good deed, even meeting your brother with a cheerful face.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'Speak good or remain silent.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'A kind word is charity.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'Smiling at your brother is an act of charity.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'Verily, with hardship comes ease.', source: 'Quran 94:6' },
  { text: 'And He found you lost and guided you.', source: 'Quran 93:7' },
  { text: 'So remember Me; I will remember you.', source: 'Quran 2:152' },
  { text: 'Allah does not burden a soul beyond that it can bear.', source: 'Quran 2:286' },
  { text: 'Indeed, the patient will be given their reward without account.', source: 'Quran 39:10' },
  { text: 'And whoever puts their trust in Allah, He will be enough for them.', source: 'Quran 65:3' },
  { text: 'The most beloved deed to Allah is the most regular and constant even if it were little.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'The best of people are those who are most beneficial to people.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'Seeking knowledge is an obligation upon every Muslim.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'The merciful are shown mercy by the Most Merciful.', source: 'Prophet Muhammad (PBUH)' },
  { text: 'And We have certainly made the Quran easy for remembrance.', source: 'Quran 54:17' },
  { text: 'My Lord, increase me in knowledge.', source: 'Quran 20:114' },
  { text: 'Indeed, prayer prohibits immorality and wrongdoing.', source: 'Quran 29:45' },
];

export function getDailyQuote(): { text: string; source: string } {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return DAILY_QUOTES[dayOfYear % DAILY_QUOTES.length];
}

export function getTimeGreeting(): { greeting: string; emoji: string } {
  const hour = new Date().getHours();
  if (hour >= 3 && hour < 12) return { greeting: 'Good Morning', emoji: '🌅' };
  if (hour >= 12 && hour < 17) return { greeting: 'Good Afternoon', emoji: '☀️' };
  if (hour >= 17 && hour < 21) return { greeting: 'Good Evening', emoji: '🌇' };
  return { greeting: 'Good Night', emoji: '🌙' };
}
