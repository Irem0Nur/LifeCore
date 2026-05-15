// Karakter sistemi TypeScript tip tanımlamaları

// Resimdeki 8 karakter türü
export type CharacterTypeId =
  | 'mekancid'
  | 'pirako'
  | 'ninjako'
  | 'detektifis'
  | 'witchy'
  | 'astropuff'
  | 'dinoclaw'
  | 'cyberbun';

// Her karakterin 5 evrim aşaması (resimle birebir eşleşiyor)
export type EvolutionStage = 1 | 2 | 3 | 4 | 5;
export type EvolutionStageName = 'yumurta' | 'cikis' | 'bebek' | 'genc' | 'yetiskin';

// Karakterin mevcut ruh hali
export type CharacterMood = 'mutlu' | 'normal' | 'uykulu' | 'üzgün' | 'enerjik' | 'sakin';

export type CharacterState = {
  typeId: CharacterTypeId;
  stage: EvolutionStage;
  name: string;         // Kullanıcının verdiği isim
  xp: number;           // Toplam XP
  mamaLevel: number;    // 0-100 arası mama doluluk seviyesi
  happiness: number;    // 0-100 arası mutluluk seviyesi
  energy: number;       // 0-100 arası enerji seviyesi
  mood: CharacterMood;
  lastInteraction: string; // ISO 8601
  evolutionProgress: number; // Bir sonraki aşamaya yüzde kaç kaldı
};

export type CharacterTypeDefinition = {
  id: CharacterTypeId;
  name: string;
  description: string;
  personality: string;
  icon: string;         // Expo vector icon adı
  primaryColor: string;
  secondaryColor: string;
  // Her aşama için emoji/resim tanımlaması
  stageEmojis: Record<EvolutionStage, string>;
};

// Evrim tetikleyicisi: hangi aktivite hangi stat'ı etkiler
export type EvolutionTrigger = {
  activityType: 'meditation' | 'diary' | 'mood' | 'sleep' | 'quest' | 'breathing';
  xpGain: number;
  mamaGain: number;
  happinessGain: number;
  energyGain: number;
};

// XP eşikleri: her aşamadan diğerine geçiş için gereken XP
export const STAGE_XP_THRESHOLDS: Record<EvolutionStage, number> = {
  1: 0,
  2: 100,
  3: 300,
  4: 700,
  5: 1500,
};
