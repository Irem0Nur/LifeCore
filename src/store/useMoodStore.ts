// Ruh hali takibi state yönetimi

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MoodEntry, MoodLevel } from '../types/AppTypes';

const MOOD_EMOJIS: Record<MoodLevel, string> = {
  1: '😔',
  2: '😕',
  3: '😐',
  4: '🙂',
  5: '😊',
};

const MOOD_LABELS: Record<MoodLevel, string> = {
  1: 'Çok Kötü',
  2: 'Kötü',
  3: 'Normal',
  4: 'İyi',
  5: 'Harika',
};

type MoodStore = {
  entries: MoodEntry[];
  todayMood: MoodEntry | null;
  moodEmojis: typeof MOOD_EMOJIS;
  moodLabels: typeof MOOD_LABELS;

  addMoodEntry: (level: MoodLevel, note?: string) => void;
  loadEntries: () => Promise<void>;
  getWeeklyAverage: () => number;
  getRecentEntries: (days: number) => MoodEntry[];
};

export const useMoodStore = create<MoodStore>((set, get) => ({
  entries: [],
  todayMood: null,
  moodEmojis: MOOD_EMOJIS,
  moodLabels: MOOD_LABELS,

  addMoodEntry: (level, note) => {
    const today = new Date().toISOString().split('T')[0];
    const newEntry: MoodEntry = {
      id: `mood_${Date.now()}`,
      date: today,
      level,
      note,
      emoji: MOOD_EMOJIS[level],
    };

    const { entries } = get();
    // Aynı güne ait eski kaydı kaldır, yenisini ekle
    const filtered = entries.filter((e) => e.date !== today);
    const updated = [newEntry, ...filtered];

    set({ entries: updated, todayMood: newEntry });
    AsyncStorage.setItem('lifecore_mood', JSON.stringify(updated));
  },

  loadEntries: async () => {
    try {
      const stored = await AsyncStorage.getItem('lifecore_mood');
      if (stored) {
        const entries = JSON.parse(stored) as MoodEntry[];
        const today = new Date().toISOString().split('T')[0];
        const todayMood = entries.find((e) => e.date === today) ?? null;
        set({ entries, todayMood });
      }
    } catch {
      // sessizce geç
    }
  },

  getWeeklyAverage: () => {
    const { entries } = get();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recent = entries.filter(
      (e) => new Date(e.date) >= sevenDaysAgo
    );
    if (recent.length === 0) return 0;
    return recent.reduce((sum, e) => sum + e.level, 0) / recent.length;
  },

  getRecentEntries: (days) => {
    const { entries } = get();
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return entries.filter((e) => new Date(e.date) >= cutoff);
  },
}));
