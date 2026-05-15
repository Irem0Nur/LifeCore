// Günlük görev tanımlamaları
// Her görev tamamlandığında XP, mama ve coin kazandırır

export type QuestDifficulty = 'easy' | 'medium' | 'hard';

export type QuestDefinition = {
  id: string;
  title: string;
  description: string;
  icon: string;         // Ionicons adı
  xpReward: number;
  mamaReward: number;
  coinReward: number;
  difficulty: QuestDifficulty;
  category: 'wellness' | 'mindfulness' | 'physical' | 'creative' | 'social';
  isPremiumOnly: boolean;
  targetScreen?: string; // Kullanıcıyı hangi ekrana yönlendirsin
};

export const DAILY_QUESTS: QuestDefinition[] = [
  {
    id: 'quest_meditation_5min',
    title: '5 Dakika Meditasyon',
    description: 'En az 5 dakika meditasyon seansı tamamla',
    icon: 'leaf',
    xpReward: 20,
    mamaReward: 15,
    coinReward: 5,
    difficulty: 'easy',
    category: 'mindfulness',
    isPremiumOnly: false,
    targetScreen: 'Meditation',
  },
  {
    id: 'quest_diary_write',
    title: 'Günlük Yaz',
    description: 'Bugüne ait en az 50 kelimelik bir günlük girişi yap',
    icon: 'journal',
    xpReward: 25,
    mamaReward: 10,
    coinReward: 8,
    difficulty: 'easy',
    category: 'creative',
    isPremiumOnly: false,
    targetScreen: 'Diary',
  },
  {
    id: 'quest_mood_check',
    title: 'Ruh Halini Kontrol Et',
    description: 'Bugünkü ruh halini kaydet',
    icon: 'happy',
    xpReward: 10,
    mamaReward: 5,
    coinReward: 3,
    difficulty: 'easy',
    category: 'wellness',
    isPremiumOnly: false,
    targetScreen: 'MoodTracker',
  },
  {
    id: 'quest_breathing_exercise',
    title: 'Nefes Egzersizi',
    description: 'Bir nefes egzersizi seansını tamamla',
    icon: 'water',
    xpReward: 15,
    mamaReward: 12,
    coinReward: 4,
    difficulty: 'easy',
    category: 'mindfulness',
    isPremiumOnly: false,
    targetScreen: 'Breathing',
  },
  {
    id: 'quest_sleep_log',
    title: 'Uyku Kaydı',
    description: 'Dün geceki uyku saatlerini kaydet',
    icon: 'moon',
    xpReward: 15,
    mamaReward: 8,
    coinReward: 4,
    difficulty: 'easy',
    category: 'wellness',
    isPremiumOnly: false,
    targetScreen: 'Sleep',
  },
  {
    id: 'quest_face_yoga',
    title: 'Yüz Yogası',
    description: 'Bir yüz yogası dersi tamamla',
    icon: 'sunny',
    xpReward: 20,
    mamaReward: 10,
    coinReward: 6,
    difficulty: 'medium',
    category: 'physical',
    isPremiumOnly: false,
    targetScreen: 'FaceYoga',
  },
  {
    id: 'quest_calorie_track',
    title: 'Kalori Takibi',
    description: 'Bugün yediğin 3 öğünü kaydet',
    icon: 'restaurant',
    xpReward: 30,
    mamaReward: 15,
    coinReward: 10,
    difficulty: 'medium',
    category: 'wellness',
    isPremiumOnly: false,
    targetScreen: 'Calorie',
  },
  {
    id: 'quest_meditation_20min',
    title: '20 Dakika Derin Meditasyon',
    description: 'En az 20 dakika kesintisiz meditasyon tamamla',
    icon: 'infinite',
    xpReward: 60,
    mamaReward: 40,
    coinReward: 20,
    difficulty: 'hard',
    category: 'mindfulness',
    isPremiumOnly: true,
    targetScreen: 'Meditation',
  },
  {
    id: 'quest_blog_read',
    title: 'Bakım İpucu Oku',
    description: 'Kişisel bakım blogunda bir yazı oku',
    icon: 'book',
    xpReward: 12,
    mamaReward: 5,
    coinReward: 3,
    difficulty: 'easy',
    category: 'creative',
    isPremiumOnly: false,
    targetScreen: 'Blog',
  },
  {
    id: 'quest_streak_maintain',
    title: 'Seriyi Koru',
    description: 'Bugün uygulamayı aç ve en az 1 görev tamamla',
    icon: 'flame',
    xpReward: 10,
    mamaReward: 5,
    coinReward: 5,
    difficulty: 'easy',
    category: 'wellness',
    isPremiumOnly: false,
  },
];

// Haftalık özel görevler (bonus)
export const WEEKLY_BONUS_QUESTS: QuestDefinition[] = [
  {
    id: 'weekly_7day_streak',
    title: '7 Günlük Seri',
    description: '7 gün üst üste uygulamayı aç',
    icon: 'trophy',
    xpReward: 100,
    mamaReward: 50,
    coinReward: 30,
    difficulty: 'hard',
    category: 'wellness',
    isPremiumOnly: false,
  },
  {
    id: 'weekly_meditation_streak',
    title: 'Meditasyon Haftası',
    description: '7 gün üst üste meditasyon yap',
    icon: 'star',
    xpReward: 150,
    mamaReward: 70,
    coinReward: 50,
    difficulty: 'hard',
    category: 'mindfulness',
    isPremiumOnly: false,
  },
];
