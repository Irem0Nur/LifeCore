// XP hesaplama yardımcı fonksiyonları

import { EvolutionStage, STAGE_XP_THRESHOLDS } from '../types/CharacterTypes';

// Verilen toplam XP'ye göre hangi aşamada olunduğunu hesaplar
export function calculateStage(totalXP: number): EvolutionStage {
  if (totalXP >= STAGE_XP_THRESHOLDS[5]) return 5;
  if (totalXP >= STAGE_XP_THRESHOLDS[4]) return 4;
  if (totalXP >= STAGE_XP_THRESHOLDS[3]) return 3;
  if (totalXP >= STAGE_XP_THRESHOLDS[2]) return 2;
  return 1;
}

// Bir sonraki aşamaya ne kadar XP kaldığını döndürür
export function xpToNextStage(totalXP: number): number {
  const stage = calculateStage(totalXP);
  if (stage === 5) return 0;
  const next = (stage + 1) as EvolutionStage;
  return STAGE_XP_THRESHOLDS[next] - totalXP;
}

// Mevcut aşamadaki ilerleme yüzdesini 0-100 arasında döndürür
export function stageProgressPercent(totalXP: number): number {
  const stage = calculateStage(totalXP);
  if (stage === 5) return 100;

  const currentThreshold = STAGE_XP_THRESHOLDS[stage];
  const nextThreshold = STAGE_XP_THRESHOLDS[(stage + 1) as EvolutionStage];
  const progress = ((totalXP - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
  return Math.min(100, Math.max(0, Math.round(progress)));
}

// Meditasyon süresi bazlı XP hesabı
export function meditationXP(durationMinutes: number): number {
  if (durationMinutes < 5) return 5;
  if (durationMinutes < 10) return 20;
  if (durationMinutes < 20) return 35;
  return 60;
}

// Streak bonusu: 7 günlük seriler için %50 bonus XP
export function applyStreakBonus(baseXP: number, streak: number): number {
  if (streak >= 30) return Math.round(baseXP * 2.0);
  if (streak >= 14) return Math.round(baseXP * 1.75);
  if (streak >= 7) return Math.round(baseXP * 1.5);
  if (streak >= 3) return Math.round(baseXP * 1.25);
  return baseXP;
}
