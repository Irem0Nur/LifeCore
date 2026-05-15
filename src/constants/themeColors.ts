// Cozy & pastel renk paleti — tasarım rehberi
// Pinterest + Finch + Animal Crossing karışımı his

export const COLORS = {
  // Ana mor/lila tonları
  primary: '#C084FC',       // Ana aksiyonu temsil eden canlı lila
  primaryLight: '#E9D5FF',  // Arka plan, kart, input
  primaryDark: '#7C3AED',   // Başlık, aktif sekme

  // İkincil pembe tonları
  secondary: '#F472B6',
  secondaryLight: '#FCE7F3',
  secondaryDark: '#BE185D',

  // Nötr krem/bej
  background: '#FDF4FF',    // Ana ekran arka planı
  surface: '#FFFFFF',       // Kart yüzeyi
  surfaceAlt: '#F8E8FF',    // Alternatif kart

  // Metin
  textPrimary: '#1E1B4B',   // Koyu başlık
  textSecondary: '#6B7280', // Alt metin
  textMuted: '#9CA3AF',     // İpucu metin
  textOnPrimary: '#FFFFFF', // Renkli üzerine metin

  // Durum renkleri
  success: '#86EFAC',   // Tamamlandı, pozitif
  successDark: '#16A34A',
  warning: '#FDE68A',   // Uyarı, orta
  warningDark: '#D97706',
  error: '#FCA5A5',     // Hata, kötü ruh hali
  errorDark: '#DC2626',
  info: '#BAE6FD',      // Bilgi
  infoDark: '#0284C7',

  // Ruh hali renkleri
  moodHappy: '#FDE68A',    // Mutlu - sarı
  moodSad: '#BAE6FD',      // Üzgün - mavi
  moodCalm: '#D1FAE5',     // Sakin - yeşil
  moodEnergetic: '#FED7AA', // Enerjik - turuncu
  moodAngry: '#FCA5A5',    // Sinirli - kırmızı
  moodNeutral: '#E5E7EB',  // Normal - gri

  // Karakter tema renkleri (karakterData ile eşleşiyor)
  mekancid: '#60A5FA',
  pirako: '#F87171',
  ninjako: '#A78BFA',
  detektifis: '#D97706',
  witchy: '#8B5CF6',
  astropuff: '#38BDF8',
  dinoclaw: '#84CC16',
  cyberbun: '#EC4899',

  // Gamification
  xpGold: '#FBBF24',
  coinGold: '#F59E0B',
  streakOrange: '#FB923C',
  premiumPurple: '#9333EA',

  // Tab bar
  tabActive: '#7C3AED',
  tabInactive: '#9CA3AF',
  tabBackground: '#FFFFFF',
} as const;

export const GRADIENTS = {
  primary: ['#E9D5FF', '#FDF4FF'],
  character: ['#F3E8FF', '#FEE2F8'],
  meditation: ['#DBEAFE', '#EDE9FE'],
  mood: ['#FEF3C7', '#FCE7F3'],
  quest: ['#D1FAE5', '#E0F2FE'],
  premium: ['#7C3AED', '#C084FC'],
} as const;

export const FONT_SIZES = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 30,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const BORDER_RADIUS = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  full: 999,
} as const;
