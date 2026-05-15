// Karakter evrim motoru
// Aktivitelere göre karakterin kişilik tipini belirler

import { CharacterTypeId, EvolutionStage } from '../types/CharacterTypes';

type ActivityStats = {
  meditationMinutes: number;
  diaryEntries: number;
  sleepAvgHours: number;
  questsCompleted: number;
  breathingMinutes: number;
};

// Kullanıcının aktivite profiline göre en uygun karakter önerir
export function suggestCharacterType(stats: ActivityStats): CharacterTypeId {
  const { meditationMinutes, diaryEntries, sleepAvgHours, questsCompleted, breathingMinutes } = stats;

  if (meditationMinutes > 100 || breathingMinutes > 60) return 'witchy';    // mistik/sakin tip
  if (diaryEntries > 20) return 'detektifis';                               // analitik/yazı tipi
  if (sleepAvgHours >= 8) return 'astropuff';                               // düzenli/hayalci tip
  if (questsCompleted > 30) return 'cyberbun';                              // aktif/tekno tip
  if (meditationMinutes > 50) return 'ninjako';                             // odaklı/ninja tip
  return 'pirako';                                                           // maceraperest varsayılan
}

// Aşama adını Türkçe döndürür
export function stageName(stage: EvolutionStage): string {
  const names: Record<EvolutionStage, string> = {
    1: 'Yumurta',
    2: 'Çıkış',
    3: 'Bebek',
    4: 'Genç',
    5: 'Yetişkin',
  };
  return names[stage];
}

// Evrim olduğunda kutlama mesajı
export function evolutionMessage(stage: EvolutionStage, characterName: string): string {
  const messages: Record<EvolutionStage, string> = {
    1: `${characterName} seni bekliyor... 🥚`,
    2: `${characterName} yumurtadan çıktı! Hoş geldin! 🎉`,
    3: `${characterName} büyüyor, ne kadar sevimli! 💜`,
    4: `${characterName} artık genç ve güçlü! ✨`,
    5: `${characterName} tam evrimine ulaştı! Tebrikler! 🌟`,
  };
  return messages[stage];
}
