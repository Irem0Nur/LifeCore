// Ruh hali analizi — AI companion için basit analiz motoru
// Kullanıcının geçmiş mood verilerinden içgörü çıkarır

import { MoodEntry, MoodLevel } from '../types/AppTypes';

export type MoodInsight = {
  message: string;
  suggestion: string;
  actionScreen?: string;
};

// Son 7 günün mood ortalamasına göre destekleyici mesaj üretir
export function getMoodInsight(entries: MoodEntry[]): MoodInsight {
  if (entries.length === 0) {
    return {
      message: 'Henüz ruh hali kaydın yok.',
      suggestion: 'Bugün nasıl hissettiğini kaydet, seninle birlikte büyüyelim! 💜',
      actionScreen: 'MoodTracker',
    };
  }

  const avg = entries.reduce((sum, e) => sum + e.level, 0) / entries.length;

  if (avg >= 4.5) {
    return {
      message: 'Bu hafta harikasın! ✨',
      suggestion: 'Enerjiyi korumak için bugün 5 dakika meditasyon dene.',
      actionScreen: 'Meditation',
    };
  }
  if (avg >= 3.5) {
    return {
      message: 'Genel olarak iyi gidiyorsun 🙂',
      suggestion: 'Günlük yazarsan bu hissi daha iyi anlayabiliriz.',
      actionScreen: 'Diary',
    };
  }
  if (avg >= 2.5) {
    return {
      message: 'Biraz dalgalı bir hafta geçiriyorsun.',
      suggestion: '2 dakikalık kutu nefesi sana iyi gelebilir 🌸',
      actionScreen: 'Breathing',
    };
  }
  return {
    message: 'Bu hafta zorlu görünüyor. Bu da geçer 💛',
    suggestion: 'Kendine karşı nazik ol. Küçük bir adım atmak yeterli.',
    actionScreen: 'Meditation',
  };
}

// Son 7 gün içinde hangi günlerde kayıt var?
export function getActiveDays(entries: MoodEntry[]): string[] {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  return entries
    .filter((e) => new Date(e.date) >= sevenDaysAgo)
    .map((e) => e.date);
}

// Mevcut mood seviyesi için karakter tepki mesajı
export function getCharacterReaction(level: MoodLevel): string {
  const reactions: Record<MoodLevel, string> = {
    1: 'Seninleyim, her şey geçer 💜',
    2: 'Bugün biraz zor, ama güçlüsün 🌸',
    3: 'Normal günler de güzel! Birlikte geçirelim 🌟',
    4: 'Ne güzel! Bu enerji bana da geçti ✨',
    5: 'Harikasın! Bugün ne yaparsak yapalım! 🎉',
  };
  return reactions[level];
}
