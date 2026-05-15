// Günlük görev state yönetimi

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DAILY_QUESTS } from '../constants/questDefinitions';

type CompletedQuest = {
  questId: string;
  completedAt: string; // ISO 8601
  date: string;        // YYYY-MM-DD
};

type QuestStore = {
  completedQuests: CompletedQuest[];
  todayCompleted: string[]; // questId listesi
  coins: number;

  completeQuest: (questId: string) => { xp: number; mama: number; coins: number } | null;
  isQuestCompleted: (questId: string) => boolean;
  getTodayProgress: () => { completed: number; total: number };
  loadQuests: () => Promise<void>;
  spendCoins: (amount: number) => boolean;
  earnCoins: (amount: number) => void;
};

export const useQuestStore = create<QuestStore>((set, get) => ({
  completedQuests: [],
  todayCompleted: [],
  coins: 0,

  completeQuest: (questId) => {
    const { isQuestCompleted, completedQuests, todayCompleted, coins } = get();
    if (isQuestCompleted(questId)) return null;

    const quest = DAILY_QUESTS.find((q) => q.id === questId);
    if (!quest) return null;

    const today = new Date().toISOString().split('T')[0];
    const newCompleted: CompletedQuest = {
      questId,
      completedAt: new Date().toISOString(),
      date: today,
    };

    const updatedCompleted = [...completedQuests, newCompleted];
    const updatedToday = [...todayCompleted, questId];
    const updatedCoins = coins + quest.coinReward;

    set({
      completedQuests: updatedCompleted,
      todayCompleted: updatedToday,
      coins: updatedCoins,
    });

    AsyncStorage.setItem('lifecore_quests', JSON.stringify(updatedCompleted));
    AsyncStorage.setItem('lifecore_coins', String(updatedCoins));

    return { xp: quest.xpReward, mama: quest.mamaReward, coins: quest.coinReward };
  },

  isQuestCompleted: (questId) => {
    const { todayCompleted } = get();
    return todayCompleted.includes(questId);
  },

  getTodayProgress: () => {
    const { todayCompleted } = get();
    const freeQuests = DAILY_QUESTS.filter((q) => !q.isPremiumOnly);
    return {
      completed: todayCompleted.length,
      total: freeQuests.length,
    };
  },

  loadQuests: async () => {
    try {
      const [storedQuests, storedCoins] = await Promise.all([
        AsyncStorage.getItem('lifecore_quests'),
        AsyncStorage.getItem('lifecore_coins'),
      ]);

      const completedQuests: CompletedQuest[] = storedQuests ? JSON.parse(storedQuests) : [];
      const coins = storedCoins ? parseInt(storedCoins, 10) : 0;

      const today = new Date().toISOString().split('T')[0];
      const todayCompleted = completedQuests
        .filter((q) => q.date === today)
        .map((q) => q.questId);

      set({ completedQuests, todayCompleted, coins });
    } catch {
      // sessizce geç
    }
  },

  spendCoins: (amount) => {
    const { coins } = get();
    if (coins < amount) return false;
    const updatedCoins = coins - amount;
    set({ coins: updatedCoins });
    AsyncStorage.setItem('lifecore_coins', String(updatedCoins));
    return true;
  },

  earnCoins: (amount) => {
    const { coins } = get();
    const updatedCoins = coins + amount;
    set({ coins: updatedCoins });
    AsyncStorage.setItem('lifecore_coins', String(updatedCoins));
  },
}));
