// Resimdeki 8 karakterin tam tanımlaması
// Her karakter 5 aşamadan oluşur: Yumurta → Çıkış → Bebek → Genç → Yetişkin

import { CharacterTypeDefinition } from '../types/CharacterTypes';

export const CHARACTER_DEFINITIONS: CharacterTypeDefinition[] = [
  {
    id: 'mekancid',
    name: 'Mekancid',
    description: 'Transformers tarzı, güçlü ve teknolojik savaşçı.',
    personality: 'Analitik, güçlü, verimli. Seni sistemli bir şekilde destekler.',
    icon: 'settings',
    primaryColor: '#60A5FA',
    secondaryColor: '#1E40AF',
    stageEmojis: { 1: '🥚', 2: '🤖', 3: '⚙️', 4: '🦾', 5: '🤖✨' },
  },
  {
    id: 'pirako',
    name: 'Pirako',
    description: 'Korsan ruhlu, macera sever ve cesur denizci yaratık.',
    personality: 'Cesur, heyecanlı, maceraperest. Her görevi bir serüvene çevirir.',
    icon: 'anchor',
    primaryColor: '#F87171',
    secondaryColor: '#991B1B',
    stageEmojis: { 1: '🥚', 2: '🏴‍☠️', 3: '⚓', 4: '🗡️', 5: '🏴‍☠️✨' },
  },
  {
    id: 'ninjako',
    name: 'Ninjako',
    description: 'Gölgeyi seven, hızlı ve çevik ninja savaşçısı.',
    personality: 'Sessiz, odaklı, kararlı. Meditasyon ve odaklanma görevlerinde parlar.',
    icon: 'flash',
    primaryColor: '#A78BFA',
    secondaryColor: '#4C1D95',
    stageEmojis: { 1: '🥚', 2: '🥷', 3: '⚡', 4: '🌑', 5: '🥷✨' },
  },
  {
    id: 'detektifis',
    name: 'Detektifis',
    description: 'Zeki, meraklı ve her gizemi çözen sevimli dedektif.',
    personality: 'Analitik, meraklı, sistematik. Günlük ve mood takibini sever.',
    icon: 'search',
    primaryColor: '#D97706',
    secondaryColor: '#78350F',
    stageEmojis: { 1: '🥚', 2: '🔍', 3: '🕵️', 4: '📋', 5: '🕵️✨' },
  },
  {
    id: 'witchy',
    name: 'Witchy',
    description: 'Büyü seven, sihirli güçlere sahip minik cadı.',
    personality: 'Mistik, yaratıcı, sezgisel. Nefes egzersizleri ve meditasyonda enerji kazanır.',
    icon: 'sparkles',
    primaryColor: '#8B5CF6',
    secondaryColor: '#2E1065',
    stageEmojis: { 1: '🥚', 2: '🧙', 3: '✨', 4: '🌙', 5: '🧙✨' },
  },
  {
    id: 'astropuff',
    name: 'Astropuff',
    description: 'Uzaydan gelen, keşfetmeyi seven uzay yolcusu.',
    personality: 'Meraklı, hayalci, iyimser. Uyku takibi ve yıldız sayma görevlerini sever.',
    icon: 'planet',
    primaryColor: '#38BDF8',
    secondaryColor: '#0C4A6E',
    stageEmojis: { 1: '🥚', 2: '👾', 3: '🚀', 4: '⭐', 5: '👾✨' },
  },
  {
    id: 'dinoclaw',
    name: 'Dinoclaw',
    description: 'Taş devrinden gelen, güçlü ve sadık dinozor dostu.',
    personality: 'Güçlü, koruyucu, sadık. Spor ve kalori takibinde enerji kazanır.',
    icon: 'leaf',
    primaryColor: '#84CC16',
    secondaryColor: '#365314',
    stageEmojis: { 1: '🥚', 2: '🦕', 3: '🌿', 4: '🦖', 5: '🦖✨' },
  },
  {
    id: 'cyberbun',
    name: 'Cyberbun',
    description: 'Siber dünyada yaşayan, hacker zihinli tavşan.',
    personality: 'Zeki, hızlı, teknoloji meraklısı. Premium özellikleri açmayı ve görevleri tamamlamayı sever.',
    icon: 'hardware-chip',
    primaryColor: '#EC4899',
    secondaryColor: '#831843',
    stageEmojis: { 1: '🥚', 2: '🐰', 3: '💻', 4: '🌐', 5: '🐰✨' },
  },
];

// Karakterin kullanım süresine göre söylediği destekleyici mesajlar
export const CHARACTER_MESSAGES = {
  longAbsence: [
    'Seni özledim... Bugün nasılsın? 💜',
    'Birlikte küçük bir nefes egzersizi yapalım mı? 🌸',
    'Buradayım, hazır olduğunda başlayabiliriz 🌟',
  ],
  afterMeditation: [
    'Harika! Şimdi çok daha sakin hissediyorum 😌',
    'Bu meditasyon bana da iyi geldi! ✨',
    'Seninle birlikte büyüyorum 💜',
  ],
  afterGoodSleep: [
    'Ne güzel uyumuşsun! Ben de enerjiyim! ⚡',
    'Bugün harika şeyler yapacağız! 🌟',
  ],
  lowMood: [
    'Bugün biraz zor görünüyor. Bu da geçer, yanındayım 💛',
    '2 dakikalık nefes egzersizi deneyelim mi? 🌸',
    'Her gün yeni bir başlangıç 💜',
  ],
  questComplete: [
    'Muhteşemsin! 🎉',
    'Bak ne kadar büyüdüm! ✨',
    'Birlikte yapamayacağımız şey yok! 🌟',
  ],
};
