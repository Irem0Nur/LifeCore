// Günlük sıfırlama hook'u
// Her yeni günde streak ve görevleri kontrol eder

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStreakStore } from '../store/useStreakStore';
import { useCharacterStore } from '../store/useCharacterStore';
import { useQuestStore } from '../store/useQuestStore';
import { useMoodStore } from '../store/useMoodStore';
import { usePremiumStore } from '../store/usePremiumStore';
import { useNotifications } from './useNotifications';

// Bildirim gönderilecek streak kilometre taşları
const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100];

export function useDailyReset() {
  const loadStreak = useStreakStore((s: any) => s.loadStreak);
  const markTodayActive = useStreakStore((s: any) => s.markTodayActive);
  const getCurrentStreak = useStreakStore((s: any) => s.currentStreak);
  const loadCharacter = useCharacterStore((s: any) => s.loadCharacter);
  const loadQuests = useQuestStore((s: any) => s.loadQuests);
  const loadMood = useMoodStore((s: any) => s.loadEntries);
  const loadPremium = usePremiumStore((s: any) => s.loadPremiumStatus);
  const checkPremiumExpiry = usePremiumStore((s: any) => s.checkIfExpired);
  const { sendStreakNotification } = useNotifications();

  const initializeDailyReset = async () => {
    await Promise.all([
      loadStreak(),
      loadCharacter(),
      loadQuests(),
      loadMood(),
      loadPremium(),
    ]);

    markTodayActive();
    checkPremiumExpiry();

    // Streak kilometre taşına ulaşıldıysa bildirim gönder
    const streak: number = getCurrentStreak;
    if (STREAK_MILESTONES.includes(streak)) {
      await sendStreakNotification(streak);
    }

    const lastReset = await AsyncStorage.getItem('lifecore_last_reset');
    const today = new Date().toISOString().split('T')[0];

    if (lastReset !== today) {
      await AsyncStorage.setItem('lifecore_last_reset', today);
    }
  };

  return { initializeDailyReset };
}
