// Kimlik doğrulama state yönetimi (Zustand)
// Kullanıcı giriş/çıkış ve profil bilgilerini tutar

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, NotificationSettings } from '../types/AppTypes';

type AuthState = {
  user: UserProfile | null;
  isLoggedIn: boolean;
  isLoading: boolean;

  // Eylemler
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, displayName: string) => Promise<boolean>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updateNotificationSettings: (settings: NotificationSettings) => void;
};

const DEFAULT_NOTIFICATIONS: NotificationSettings = {
  dailyReminder: true,
  reminderTime: '09:00',
  questReminders: true,
  streakAlerts: true,
  meditationReminders: false,
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoggedIn: false,
  isLoading: true,

  login: async (email, password) => {
    // TODO: Gerçek API entegrasyonu buraya gelecek
    // Şimdilik local simülasyon
    try {
      const stored = await AsyncStorage.getItem('lifecore_user');
      if (stored) {
        const user = JSON.parse(stored) as UserProfile;
        if (user.email === email) {
          set({ user, isLoggedIn: true });
          return true;
        }
      }
      return false;
    } catch {
      return false;
    }
  },

  register: async (email, password, displayName) => {
    try {
      const newUser: UserProfile = {
        id: `user_${Date.now()}`,
        email,
        displayName,
        isPremium: false,
        createdAt: new Date().toISOString(),
        notifications: DEFAULT_NOTIFICATIONS,
      };
      await AsyncStorage.setItem('lifecore_user', JSON.stringify(newUser));
      set({ user: newUser, isLoggedIn: true });
      return true;
    } catch {
      return false;
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem('lifecore_user');
    set({ user: null, isLoggedIn: false });
  },

  loadUser: async () => {
    try {
      const stored = await AsyncStorage.getItem('lifecore_user');
      if (stored) {
        const user = JSON.parse(stored) as UserProfile;
        set({ user, isLoggedIn: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  updateProfile: (updates) => {
    const { user } = get();
    if (!user) return;
    const updated = { ...user, ...updates };
    set({ user: updated });
    AsyncStorage.setItem('lifecore_user', JSON.stringify(updated));
  },

  updateNotificationSettings: (settings) => {
    const { user } = get();
    if (!user) return;
    const updated = { ...user, notifications: settings };
    set({ user: updated });
    AsyncStorage.setItem('lifecore_user', JSON.stringify(updated));
  },
}));
