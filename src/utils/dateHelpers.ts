// Tarih yardımcı fonksiyonları

// Türkçe gün ve ay isimleri
const TR_DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const TR_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

export function formatDateTR(dateStr: string): string {
  const date = new Date(dateStr);
  return `${date.getDate()} ${TR_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function getDayNameTR(dateStr: string): string {
  return TR_DAYS[new Date(dateStr).getDay()];
}

export function getMonthNameTR(month: number): string {
  return TR_MONTHS[month];
}

export function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

export function daysAgo(n: number): string {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return date.toISOString().split('T')[0];
}

// İki tarih arasındaki gün farkı
export function daysBetween(from: string, to: string): number {
  const diff = new Date(to).getTime() - new Date(from).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// Uyku süresini saat:dakika olarak formatlar
export function formatSleepDuration(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}s ${m}dk`;
}

// "09:00" formatındaki saati Date objesine çevirir (bugün için)
export function timeStringToDate(timeStr: string): Date {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

// İki zaman arasındaki saat farkını hesaplar (uyku için)
export function calculateSleepHours(bedTime: string, wakeTime: string): number {
  const bed = timeStringToDate(bedTime);
  const wake = timeStringToDate(wakeTime);

  // Eğer yatış saati gece, uyanış sabah ise
  if (wake < bed) {
    wake.setDate(wake.getDate() + 1);
  }

  const diffMs = wake.getTime() - bed.getTime();
  return diffMs / (1000 * 60 * 60);
}

// Regl tahmini: son dönem başlangıcına göre sonraki dönem tahmini
export function predictNextPeriod(lastStartDate: string, cycleLength = 28): string {
  const last = new Date(lastStartDate);
  last.setDate(last.getDate() + cycleLength);
  return last.toISOString().split('T')[0];
}
