// Günlük Görevler Ekranı

import React from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { DAILY_QUESTS } from '../../constants/questDefinitions';
import { useQuestStore } from '../../store/useQuestStore';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useStreakStore } from '../../store/useStreakStore';
import { useNotifications } from '../../hooks/useNotifications';
import QuestCard from '../../components/gamification/QuestCard';
import StreakCounter from '../../components/gamification/StreakCounter';
import CoinBalance from '../../components/gamification/CoinBalance';
import PastelCard from '../../components/shared/PastelCard';
import { COLORS, FONT_SIZES, SPACING, GRADIENTS, BORDER_RADIUS } from '../../constants/themeColors';

export default function DailyQuestScreen() {
  const navigation = useNavigation<any>();
  const { completeQuest, isQuestCompleted, getTodayProgress, coins } = useQuestStore();
  const onActivityComplete = useCharacterStore((s) => s.onActivityComplete);
  const { currentStreak, isActiveToday } = useStreakStore();
  const { completed, total } = getTodayProgress();
  const { sendQuestCompletionNotification } = useNotifications();

  const handleQuestPress = (questId: string, targetScreen?: string) => {
    if (isQuestCompleted(questId)) return;

    if (targetScreen) {
      navigation.navigate(targetScreen);
    } else {
      const result = completeQuest(questId);
      if (result) {
        onActivityComplete('quest');
        const quest = DAILY_QUESTS.find((q) => q.id === questId);
        if (quest) sendQuestCompletionNotification(quest.title);
        Alert.alert(
          '🎉 Görev Tamamlandı!',
          `+${result.xp} XP, +${result.mama} mama, +${result.coins} coin kazandın!`,
          [{ text: 'Harika! 💜' }]
        );
      }
    }
  };

  const freeQuests = DAILY_QUESTS.filter((q) => !q.isPremiumOnly);
  const premiumQuests = DAILY_QUESTS.filter((q) => q.isPremiumOnly);

  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={GRADIENTS.quest as any} style={styles.header}>
        <Text style={styles.title}>Günlük Görevler 🏆</Text>
        <Text style={styles.subtitle}>Görev tamamla, karakterini besle!</Text>

        <View style={styles.statsRow}>
          <StreakCounter streak={currentStreak} isActiveToday={isActiveToday()} />
          <CoinBalance coins={coins} />
        </View>

        {/* İlerleme */}
        <PastelCard backgroundColor="rgba(255,255,255,0.7)" style={styles.progressCard}>
          <View style={styles.progressLabelRow}>
            <Text style={styles.progressLabel}>Bugünkü İlerleme</Text>
            <Text style={styles.progressCount}>{completed}/{total}</Text>
          </View>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
          </View>
          {completed === total && total > 0 && (
            <Text style={styles.allDoneText}>🎉 Tüm görevleri tamamladın!</Text>
          )}
        </PastelCard>
      </LinearGradient>

      <View style={styles.content}>
        {/* Ücretsiz görevler */}
        <Text style={styles.sectionTitle}>Bugünkü Görevler</Text>
        {freeQuests.map((quest) => (
          <QuestCard
            key={quest.id}
            quest={quest}
            isCompleted={isQuestCompleted(quest.id)}
            onPress={() => handleQuestPress(quest.id, quest.targetScreen)}
          />
        ))}

        {/* Premium görevler */}
        <Text style={styles.sectionTitle}>Premium Görevler ✨</Text>
        {premiumQuests.map((quest) => (
          <QuestCard
            key={quest.id}
            quest={quest}
            isCompleted={isQuestCompleted(quest.id)}
            onPress={() => handleQuestPress(quest.id, quest.targetScreen)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.lg, paddingTop: SPACING.xl + 8, gap: SPACING.sm },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: COLORS.primaryDark },
  subtitle: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  statsRow: { flexDirection: 'row', gap: SPACING.sm },
  progressCard: { gap: SPACING.xs },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.textPrimary },
  progressCount: { fontSize: FONT_SIZES.sm, fontWeight: '700', color: COLORS.primary },
  progressBg: { height: 10, backgroundColor: COLORS.primaryLight, borderRadius: BORDER_RADIUS.full, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: BORDER_RADIUS.full },
  allDoneText: { fontSize: FONT_SIZES.sm, color: COLORS.successDark, fontWeight: '700', textAlign: 'center' },
  content: { padding: SPACING.md, gap: SPACING.sm },
  sectionTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginTop: SPACING.sm },
});
