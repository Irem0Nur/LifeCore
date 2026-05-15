// Streak (seri) state yönetimi
// Streak bozulduğunda cezalandırmaz, teşvik eder

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

type StreakData = {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  totalActiveDays: number;
};

type StreakStore = StreakData & {
  markTodayActive: () => void;
  loadStreak: () => Promise<void>;
  isActiveToday: () => boolean;
};

const DEFAULT_STREAK: StreakData = {
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: '',
  totalActiveDays: 0,
};

export const useStreakStore = create<StreakStore>((set, get) => ({
  ...DEFAULT_STREAK,

  markTodayActive: () => {
    const state = get();
    const today = new Date().toISOString().split('T')[0];

    if (state.lastActiveDate === today) return; // zaten bugün işaretlendi

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    // Dün aktifse seriyi devam ettir, değilse 1'den başla
    const newStreak =
      state.lastActiveDate === yesterdayStr ? state.currentStreak + 1 : 1;

    const updated: StreakData = {
      currentStreak: newStreak,
      longestStreak: Math.max(newStreak, state.longestStreak),
      lastActiveDate: today,
      totalActiveDays: state.totalActiveDays + 1,
    };

    set(updated);
    AsyncStorage.setItem('lifecore_streak', JSON.stringify(updated));
  },

  loadStreak: async () => {
    try {
      const stored = await AsyncStorage.getItem('lifecore_streak');
      if (stored) {
        const data = JSON.parse(stored) as StreakData;
        set(data);
      }
    } catch {
      // sessizce geç
    }
  },

  isActiveToday: () => {
    const { lastActiveDate } = get();
    const today = new Date().toISOString().split('T')[0];
    return lastActiveDate === today;
  },
}));
