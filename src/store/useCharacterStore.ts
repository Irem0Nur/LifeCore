// Karakter state yönetimi (Zustand)
// Karakterin XP, mama, mutluluk ve evrim aşamasını yönetir

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CharacterState,
  CharacterTypeId,
  EvolutionStage,
  STAGE_XP_THRESHOLDS,
} from '../types/CharacterTypes';

type CharacterStore = {
  character: CharacterState | null;
  hasChosenCharacter: boolean;

  // Karakter başlangıç seçimi
  createCharacter: (typeId: CharacterTypeId, name: string) => void;

  // Stat güncellemeleri
  addXP: (amount: number) => void;
  feedCharacter: (mamaAmount: number) => void;
  updateMood: () => void;

  // Aktivite sonrası ödüller
  onActivityComplete: (
    activity: 'meditation' | 'diary' | 'mood' | 'sleep' | 'quest' | 'breathing',
    durationMinutes?: number
  ) => void;

  // Uygulama açıldığında çağrılır — uzun süre kullanılmamışsa stat düşürür
  applyDecayIfNeeded: () => void;

  loadCharacter: () => Promise<void>;
};

const INITIAL_CHARACTER = (typeId: CharacterTypeId, name: string): CharacterState => ({
  typeId,
  stage: 1,
  name,
  xp: 0,
  mamaLevel: 70,
  happiness: 80,
  energy: 75,
  mood: 'normal',
  lastInteraction: new Date().toISOString(),
  evolutionProgress: 0,
});

// Günlük aktivite yoksa kaç saat sonra stat düşer
const DECAY_THRESHOLD_HOURS = 24;
const DECAY_AMOUNT = 10;

export const useCharacterStore = create<CharacterStore>((set, get) => ({
  character: null,
  hasChosenCharacter: false,

  createCharacter: (typeId, name) => {
    const newCharacter = INITIAL_CHARACTER(typeId, name);
    set({ character: newCharacter, hasChosenCharacter: true });
    AsyncStorage.setItem('lifecore_character', JSON.stringify(newCharacter));
  },

  addXP: (amount) => {
    const { character } = get();
    if (!character) return;

    const newXP = character.xp + amount;
    let newStage = character.stage;

    // Evrim kontrolü
    const nextStage = (character.stage + 1) as EvolutionStage;
    if (nextStage <= 5 && newXP >= STAGE_XP_THRESHOLDS[nextStage]) {
      newStage = nextStage;
    }

    // Bir sonraki aşamaya yüzde hesabı
    const currentThreshold = STAGE_XP_THRESHOLDS[newStage];
    const nextThreshold = newStage < 5 ? STAGE_XP_THRESHOLDS[(newStage + 1) as EvolutionStage] : newXP;
    const progress = newStage < 5
      ? Math.floor(((newXP - currentThreshold) / (nextThreshold - currentThreshold)) * 100)
      : 100;

    const updated = {
      ...character,
      xp: newXP,
      stage: newStage,
      evolutionProgress: progress,
      lastInteraction: new Date().toISOString(),
    };
    set({ character: updated });
    AsyncStorage.setItem('lifecore_character', JSON.stringify(updated));
  },

  feedCharacter: (mamaAmount) => {
    const { character } = get();
    if (!character) return;
    const updated = {
      ...character,
      mamaLevel: Math.min(100, character.mamaLevel + mamaAmount),
      happiness: Math.min(100, character.happiness + Math.floor(mamaAmount / 3)),
      lastInteraction: new Date().toISOString(),
    };
    set({ character: updated });
    AsyncStorage.setItem('lifecore_character', JSON.stringify(updated));
  },

  updateMood: () => {
    const { character } = get();
    if (!character) return;

    let mood: CharacterState['mood'] = 'normal';
    const avg = (character.mamaLevel + character.happiness + character.energy) / 3;

    if (avg >= 85) mood = 'mutlu';
    else if (avg >= 70) mood = 'enerjik';
    else if (avg >= 55) mood = 'sakin';
    else if (avg >= 40) mood = 'normal';
    else if (avg >= 25) mood = 'uykulu';
    else mood = 'üzgün';

    const updated = { ...character, mood };
    set({ character: updated });
  },

  onActivityComplete: (activity, durationMinutes = 5) => {
    const { character, addXP, feedCharacter } = get();
    if (!character) return;

    const rewards: Record<string, { xp: number; mama: number; happiness: number; energy: number }> = {
      meditation: { xp: 4 * durationMinutes, mama: 15, happiness: 20, energy: 15 },
      diary:       { xp: 25, mama: 10, happiness: 15, energy: 5 },
      mood:        { xp: 10, mama: 5, happiness: 10, energy: 5 },
      sleep:       { xp: 15, mama: 8, happiness: 10, energy: 25 },
      quest:       { xp: 20, mama: 12, happiness: 15, energy: 10 },
      breathing:   { xp: 3 * durationMinutes, mama: 12, happiness: 12, energy: 10 },
    };

    const reward = rewards[activity];
    addXP(reward.xp);
    feedCharacter(reward.mama);

    const updated = {
      ...get().character!,
      happiness: Math.min(100, get().character!.happiness + reward.happiness),
      energy: Math.min(100, get().character!.energy + reward.energy),
      lastInteraction: new Date().toISOString(),
    };
    set({ character: updated });
    AsyncStorage.setItem('lifecore_character', JSON.stringify(updated));
    get().updateMood();
  },

  applyDecayIfNeeded: () => {
    const { character } = get();
    if (!character) return;

    const lastTime = new Date(character.lastInteraction).getTime();
    const now = Date.now();
    const hoursPassed = (now - lastTime) / (1000 * 60 * 60);

    if (hoursPassed >= DECAY_THRESHOLD_HOURS) {
      const decayMultiplier = Math.floor(hoursPassed / DECAY_THRESHOLD_HOURS);
      const updated = {
        ...character,
        mamaLevel: Math.max(0, character.mamaLevel - DECAY_AMOUNT * decayMultiplier),
        happiness: Math.max(0, character.happiness - DECAY_AMOUNT * decayMultiplier),
        energy: Math.max(0, character.energy - (DECAY_AMOUNT / 2) * decayMultiplier),
      };
      set({ character: updated });
      AsyncStorage.setItem('lifecore_character', JSON.stringify(updated));
      get().updateMood();
    }
  },

  loadCharacter: async () => {
    try {
      const stored = await AsyncStorage.getItem('lifecore_character');
      if (stored) {
        const character = JSON.parse(stored) as CharacterState;
        set({ character, hasChosenCharacter: true });
        get().applyDecayIfNeeded();
      }
    } catch {
      // Karakter yüklenemediyse sessizce geç
    }
  },
}));
