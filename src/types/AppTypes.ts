// Uygulamanın genel TypeScript tip tanımlamaları

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export type MoodEntry = {
  id: string;
  date: string; // ISO 8601
  level: MoodLevel;
  note?: string;
  emoji: string;
};

export type DiaryEntry = {
  id: string;
  date: string;
  content: string;
  isLocked: boolean;
  xpEarned: number;
};

export type SleepEntry = {
  id: string;
  date: string;
  bedTime: string;   // "HH:mm"
  wakeTime: string;  // "HH:mm"
  durationHours: number;
  quality: 1 | 2 | 3; // kötü / orta / iyi
};

export type CalorieEntry = {
  id: string;
  date: string;
  mealName: string;
  calories: number;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
};

export type MenstrualEntry = {
  id: string;
  startDate: string;
  endDate?: string;
  flowLevel: 1 | 2 | 3; // hafif / orta / yoğun
  symptoms: string[];
};

export type BlogPost = {
  id: string;
  title: string;
  content: string;
  category: 'skincare' | 'haircare' | 'wellness' | 'nutrition';
  imageUrl?: string;
  readTimeMinutes: number;
  isPremium: boolean;
};

export type NotificationSettings = {
  dailyReminder: boolean;
  reminderTime: string; // "HH:mm"
  questReminders: boolean;
  streakAlerts: boolean;
  meditationReminders: boolean;
};

export type UserProfile = {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  isPremium: boolean;
  createdAt: string;
  notifications: NotificationSettings;
};
