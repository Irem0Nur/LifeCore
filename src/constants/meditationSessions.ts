// Meditasyon seansları ve rahatlama müzikleri

export type MeditationCategory = 'guided' | 'music' | 'breathing' | 'sleep';

export type MeditationSession = {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  category: MeditationCategory;
  icon: string;           // Ionicons adı
  backgroundColor: string;
  isPremiumOnly: boolean;
  xpReward: number;
  mamaReward: number;
  // Gerçek ses dosyası yerine şimdilik kategori bilgisi
  audioHint: string;
};

export const MEDITATION_SESSIONS: MeditationSession[] = [
  {
    id: 'med_morning_breath',
    title: 'Sabah Nefesi',
    description: 'Güne enerjik başlamak için 5 dakikalık sabah nefes meditasyonu',
    durationMinutes: 5,
    category: 'guided',
    icon: 'sunny',
    backgroundColor: '#FEF3C7',
    isPremiumOnly: false,
    xpReward: 20,
    mamaReward: 15,
    audioHint: 'morning_breath',
  },
  {
    id: 'med_stress_relief',
    title: 'Stres Azaltma',
    description: 'Günün stresini atmak için 10 dakikalık rehberli meditasyon',
    durationMinutes: 10,
    category: 'guided',
    icon: 'leaf',
    backgroundColor: '#D1FAE5',
    isPremiumOnly: false,
    xpReward: 35,
    mamaReward: 25,
    audioHint: 'stress_relief',
  },
  {
    id: 'med_sleep_preparation',
    title: 'Uyku Hazırlığı',
    description: 'Kaliteli uyku için 15 dakikalık gevşeme meditasyonu',
    durationMinutes: 15,
    category: 'sleep',
    icon: 'moon',
    backgroundColor: '#EDE9FE',
    isPremiumOnly: false,
    xpReward: 45,
    mamaReward: 30,
    audioHint: 'sleep_prep',
  },
  {
    id: 'med_lofi_music',
    title: 'Lo-Fi Müzik',
    description: 'Odaklanmak için sakin lo-fi arkaplan müziği',
    durationMinutes: 30,
    category: 'music',
    icon: 'musical-notes',
    backgroundColor: '#FCE7F3',
    isPremiumOnly: false,
    xpReward: 60,
    mamaReward: 40,
    audioHint: 'lofi_music',
  },
  {
    id: 'med_nature_sounds',
    title: 'Doğa Sesleri',
    description: 'Yağmur ve orman sesleriyle derin rahatlama',
    durationMinutes: 20,
    category: 'music',
    icon: 'thunderstorm',
    backgroundColor: '#DBEAFE',
    isPremiumOnly: false,
    xpReward: 50,
    mamaReward: 35,
    audioHint: 'nature_sounds',
  },
  {
    id: 'med_box_breathing',
    title: 'Kutu Nefesi',
    description: '4-4-4-4 tekniğiyle kaygıyı azaltma egzersizi',
    durationMinutes: 8,
    category: 'breathing',
    icon: 'cube',
    backgroundColor: '#FEE2E2',
    isPremiumOnly: false,
    xpReward: 28,
    mamaReward: 20,
    audioHint: 'box_breathing',
  },
  {
    id: 'med_deep_focus',
    title: 'Derin Odak',
    description: '20 dakikalık derin konsantrasyon meditasyonu (premium)',
    durationMinutes: 20,
    category: 'guided',
    icon: 'eye',
    backgroundColor: '#F3E8FF',
    isPremiumOnly: true,
    xpReward: 70,
    mamaReward: 50,
    audioHint: 'deep_focus',
  },
  {
    id: 'med_crystal_bowl',
    title: 'Kristal Kase Sesleri',
    description: 'Tibetan kristal kase sesleriyle ses banyosu (premium)',
    durationMinutes: 25,
    category: 'music',
    icon: 'disc',
    backgroundColor: '#E0F2FE',
    isPremiumOnly: true,
    xpReward: 80,
    mamaReward: 55,
    audioHint: 'crystal_bowl',
  },
];

// Nefes egzersizi teknikleri (BreathingExerciseScreen için)
export type BreathingTechnique = {
  id: string;
  name: string;
  description: string;
  inhaleSeconds: number;
  holdSeconds: number;
  exhaleSeconds: number;
  holdAfterExhaleSeconds: number;
  rounds: number;
  benefit: string;
  icon: string;
  color: string;
};

export const BREATHING_TECHNIQUES: BreathingTechnique[] = [
  {
    id: 'breath_478',
    name: '4-7-8 Tekniği',
    description: 'Uyku ve kaygı için klasik nefes tekniği',
    inhaleSeconds: 4,
    holdSeconds: 7,
    exhaleSeconds: 8,
    holdAfterExhaleSeconds: 0,
    rounds: 4,
    benefit: 'Uyku kalitesini artırır, kaygıyı azaltır',
    icon: 'moon',
    color: '#EDE9FE',
  },
  {
    id: 'breath_box',
    name: 'Kutu Nefesi',
    description: 'Askeri kökenli stres azaltma tekniği',
    inhaleSeconds: 4,
    holdSeconds: 4,
    exhaleSeconds: 4,
    holdAfterExhaleSeconds: 4,
    rounds: 6,
    benefit: 'Stres ve kaygıyı anında azaltır',
    icon: 'cube',
    color: '#D1FAE5',
  },
  {
    id: 'breath_energizing',
    name: 'Enerji Nefesi',
    description: 'Sabahları enerji için hızlı nefes tekniği',
    inhaleSeconds: 2,
    holdSeconds: 0,
    exhaleSeconds: 2,
    holdAfterExhaleSeconds: 0,
    rounds: 20,
    benefit: 'Enerjiyi artırır, uyanıklığı artırır',
    icon: 'flash',
    color: '#FEF3C7',
  },
];
