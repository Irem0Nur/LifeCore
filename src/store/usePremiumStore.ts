// Premium abonelik state yönetimi
// "Zorunlu değil, konforlu" yaklaşımı

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

type PremiumPlan = 'free' | 'monthly' | 'yearly';

type PremiumState = {
  plan: PremiumPlan;
  isPremium: boolean;
  expiresAt: string | null; // ISO 8601

  // Premium özellik kontrolleri
  canAccessAdvancedMeditation: boolean;
  canAccessAIAnalysis: boolean;
  canAccessPremiumCharacters: boolean;
  canAccessUnlimitedDiary: boolean;
  canAccessPremiumRooms: boolean;

  // Eylemler
  activatePremium: (plan: PremiumPlan, expiresAt: string) => void;
  deactivatePremium: () => void;
  loadPremiumStatus: () => Promise<void>;
  checkIfExpired: () => void;
};

export const usePremiumStore = create<PremiumState>((set, get) => ({
  plan: 'free',
  isPremium: false,
  expiresAt: null,

  canAccessAdvancedMeditation: false,
  canAccessAIAnalysis: false,
  canAccessPremiumCharacters: false,
  canAccessUnlimitedDiary: false,
  canAccessPremiumRooms: false,

  activatePremium: (plan, expiresAt) => {
    const updated = {
      plan,
      isPremium: true,
      expiresAt,
      canAccessAdvancedMeditation: true,
      canAccessAIAnalysis: true,
      canAccessPremiumCharacters: true,
      canAccessUnlimitedDiary: true,
      canAccessPremiumRooms: true,
    };
    set(updated);
    AsyncStorage.setItem('lifecore_premium', JSON.stringify({ plan, expiresAt }));
  },

  deactivatePremium: () => {
    const downgraded = {
      plan: 'free' as PremiumPlan,
      isPremium: false,
      expiresAt: null,
      canAccessAdvancedMeditation: false,
      canAccessAIAnalysis: false,
      canAccessPremiumCharacters: false,
      canAccessUnlimitedDiary: false,
      canAccessPremiumRooms: false,
    };
    set(downgraded);
    AsyncStorage.removeItem('lifecore_premium');
  },

  loadPremiumStatus: async () => {
    try {
      const stored = await AsyncStorage.getItem('lifecore_premium');
      if (stored) {
        const { plan, expiresAt } = JSON.parse(stored) as { plan: PremiumPlan; expiresAt: string };
        if (new Date(expiresAt) > new Date()) {
          get().activatePremium(plan, expiresAt);
        } else {
          get().deactivatePremium();
        }
      }
    } catch {
      // sessizce geç
    }
  },

  checkIfExpired: () => {
    const { expiresAt, isPremium } = get();
    if (isPremium && expiresAt && new Date(expiresAt) <= new Date()) {
      get().deactivatePremium();
    }
  },
}));
