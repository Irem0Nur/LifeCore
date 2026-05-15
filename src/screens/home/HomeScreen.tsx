// Ana Sayfa — karakter, streak, ruh hali özeti ve hızlı eylemler

import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAuthStore } from '../../store/useAuthStore';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useStreakStore } from '../../store/useStreakStore';
import { useMoodStore } from '../../store/useMoodStore';
import { useQuestStore } from '../../store/useQuestStore';
import CharacterAvatar from '../../components/character/CharacterAvatar';
import StreakCounter from '../../components/gamification/StreakCounter';
import CoinBalance from '../../components/gamification/CoinBalance';
import PastelCard from '../../components/shared/PastelCard';
import SectionHeader from '../../components/shared/SectionHeader';
import { CHARACTER_MESSAGES } from '../../constants/characterData';
import { getMoodInsight } from '../../utils/moodAnalyzer';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, GRADIENTS } from '../../constants/themeColors';

type QuickAction = { icon: string; label: string; screen: string; color: string; emoji: string };

const QUICK_ACTIONS: QuickAction[] = [
  { icon: 'leaf',      label: 'Meditasyon', screen: 'Meditation',      color: '#D1FAE5', emoji: '🍃' },
  { icon: 'happy',     label: 'Ruh Hali',   screen: 'MoodTracker',     color: '#FEF3C7', emoji: '😊' },
  { icon: 'journal',   label: 'Günlük',     screen: 'Diary',           color: '#EDE9FE', emoji: '📒' },
  { icon: 'water',     label: 'Nefes',      screen: 'Breathing',       color: '#DBEAFE', emoji: '💨' },
  { icon: 'moon',      label: 'Uyku',       screen: 'Sleep',           color: '#F3E8FF', emoji: '🌙' },
  { icon: 'restaurant',label: 'Kalori',     screen: 'Calorie',         color: '#FCE7F3', emoji: '🥗' },
  { icon: 'sunny',     label: 'Yüz Yoga',   screen: 'FaceYoga',        color: '#FEF9C3', emoji: '✨' },
  { icon: 'book',      label: 'Blog',       screen: 'Blog',            color: '#F0FDF4', emoji: '📖' },
];

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const user = useAuthStore((s) => s.user);
  const character = useCharacterStore((s) => s.character);
  const { currentStreak, isActiveToday } = useStreakStore();
  const { todayMood, entries, moodEmojis } = useMoodStore();
  const coins = useQuestStore((s) => s.coins);

  const greeting = getGreeting();
  const insight = getMoodInsight(entries.slice(0, 7));

  // Karakterin mevcut ruh haline göre mesaj seç
  const characterMessage = character?.mood === 'üzgün' || character?.mood === 'uykulu'
    ? CHARACTER_MESSAGES.longAbsence[0]
    : CHARACTER_MESSAGES.afterMeditation[Math.floor(Math.random() * CHARACTER_MESSAGES.afterMeditation.length)];

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      {/* Üst banner */}
      <LinearGradient colors={GRADIENTS.primary as any} style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.userName}>{user?.displayName ?? 'Kullanıcı'} 👋</Text>
          </View>
          <View style={styles.badges}>
            <StreakCounter streak={currentStreak} isActiveToday={isActiveToday()} />
            <CoinBalance coins={coins} />
          </View>
        </View>

        {/* Karakter */}
        {character ? (
          <View style={styles.characterSection}>
            <CharacterAvatar character={character} size="large" />
            <View style={styles.characterInfo}>
              <Text style={styles.characterName}>{character.name}</Text>
              <Text style={styles.characterMessage}>{characterMessage}</Text>
              <TouchableOpacity
                style={styles.roomBtn}
                onPress={() => navigation.navigate('CharacterRoom')}
              >
                <Text style={styles.roomBtnText}>Odaya Git 🏠</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity style={styles.noCharacterBtn} onPress={() => navigation.navigate('Character')}>
            <Text style={styles.noCharacterText}>+ Karakterini oluştur 🥚</Text>
          </TouchableOpacity>
        )}
      </LinearGradient>

      <View style={styles.content}>

        {/* Günlük mood özeti */}
        <PastelCard backgroundColor={COLORS.surfaceAlt} style={styles.moodCard}>
          <SectionHeader
            title="Bugün Nasılsın?"
            actionLabel={todayMood ? 'Güncelle' : 'Kaydet'}
            onAction={() => navigation.navigate('MoodTracker')}
          />
          {todayMood ? (
            <View style={styles.moodDisplay}>
              <Text style={styles.moodEmoji}>{todayMood.emoji}</Text>
              <View>
                <Text style={styles.moodLabel}>{getMoodLabel(todayMood.level)}</Text>
                {todayMood.note ? <Text style={styles.moodNote}>{todayMood.note}</Text> : null}
              </View>
            </View>
          ) : (
            <Text style={styles.noMoodText}>Henüz kaydetmedin — nasıl hissediyorsun? 💜</Text>
          )}
        </PastelCard>

        {/* AI Insight */}
        <PastelCard backgroundColor="#FDF4FF" style={styles.insightCard}>
          <Text style={styles.insightMessage}>{insight.message}</Text>
          <Text style={styles.insightSuggestion}>{insight.suggestion}</Text>
          {insight.actionScreen && (
            <TouchableOpacity onPress={() => navigation.navigate(insight.actionScreen!)}>
              <Text style={styles.insightAction}>Hemen dene →</Text>
            </TouchableOpacity>
          )}
        </PastelCard>

        {/* Hızlı eylemler */}
        <SectionHeader title="Ne yapmak istersin?" />
        <View style={styles.quickGrid}>
          {QUICK_ACTIONS.map((action) => (
            <TouchableOpacity
              key={action.screen}
              style={[styles.quickItem, { backgroundColor: action.color }]}
              onPress={() => navigation.navigate(action.screen)}
              activeOpacity={0.8}
            >
              <Text style={styles.quickEmoji}>{action.emoji}</Text>
              <Text style={styles.quickLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 6)  return 'İyi geceler';
  if (h < 12) return 'Günaydın';
  if (h < 18) return 'İyi öğleden sonralar';
  return 'İyi akşamlar';
}

function getMoodLabel(level: number): string {
  return ['', 'Çok Kötü', 'Kötü', 'Normal', 'İyi', 'Harika'][level] ?? '';
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.lg, paddingTop: SPACING.xl + 8, paddingBottom: SPACING.xl },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: SPACING.lg },
  greeting: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  userName: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.primaryDark },
  badges: { gap: SPACING.xs },

  characterSection: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  characterInfo: { flex: 1 },
  characterName: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  characterMessage: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginTop: 4, lineHeight: 18 },
  roomBtn: {
    alignSelf: 'flex-start',
    marginTop: SPACING.sm,
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
  },
  roomBtnText: { fontSize: FONT_SIZES.xs, color: COLORS.primaryDark, fontWeight: '600' },

  noCharacterBtn: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
  },
  noCharacterText: { color: COLORS.primary, fontWeight: '600', fontSize: FONT_SIZES.md },

  content: { padding: SPACING.md, gap: SPACING.md },

  moodCard: { gap: SPACING.sm },
  moodDisplay: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  moodEmoji: { fontSize: 32 },
  moodLabel: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  moodNote: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginTop: 2 },
  noMoodText: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, fontStyle: 'italic' },

  insightCard: { gap: 6 },
  insightMessage: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.primaryDark },
  insightSuggestion: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, lineHeight: 20 },
  insightAction: { fontSize: FONT_SIZES.sm, color: COLORS.primary, fontWeight: '600', marginTop: 4 },

  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  quickItem: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  quickEmoji: { fontSize: 24 },
  quickLabel: { fontSize: 10, fontWeight: '600', color: COLORS.textSecondary, textAlign: 'center' },
});
