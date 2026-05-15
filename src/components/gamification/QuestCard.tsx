// Görev kartı bileşeni
// Tamamlandı/tamamlanmadı durumunu görsel olarak gösterir

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { QuestDefinition } from '../../constants/questDefinitions';
import { COLORS, FONT_SIZES, BORDER_RADIUS, SPACING } from '../../constants/themeColors';
import PremiumLockOverlay from '../shared/PremiumLockOverlay';
import { usePremiumStore } from '../../store/usePremiumStore';

type Props = {
  quest: QuestDefinition;
  isCompleted: boolean;
  onPress: () => void;
};

export default function QuestCard({ quest, isCompleted, onPress }: Props) {
  const isPremium = usePremiumStore((s) => s.isPremium);
  const isLocked = quest.isPremiumOnly && !isPremium;

  return (
    <TouchableOpacity
      style={[styles.card, isCompleted && styles.completed]}
      onPress={onPress}
      disabled={isLocked || isCompleted}
      activeOpacity={0.8}
    >
      <View style={[styles.iconCircle, { backgroundColor: isCompleted ? COLORS.success + '40' : COLORS.primaryLight }]}>
        <Ionicons
          name={quest.icon as any}
          size={22}
          color={isCompleted ? COLORS.successDark : COLORS.primary}
        />
      </View>

      <View style={styles.info}>
        <Text style={[styles.title, isCompleted && styles.completedText]}>{quest.title}</Text>
        <Text style={styles.description} numberOfLines={1}>{quest.description}</Text>

        <View style={styles.rewards}>
          <View style={styles.rewardBadge}>
            <Ionicons name="star" size={10} color={COLORS.xpGold} />
            <Text style={styles.rewardText}>+{quest.xpReward} XP</Text>
          </View>
          <View style={styles.rewardBadge}>
            <Text style={styles.rewardText}>🍖 +{quest.mamaReward}</Text>
          </View>
          <View style={styles.rewardBadge}>
            <Text style={styles.rewardText}>🪙 +{quest.coinReward}</Text>
          </View>
        </View>
      </View>

      {isCompleted && (
        <View style={styles.checkmark}>
          <Ionicons name="checkmark-circle" size={28} color={COLORS.successDark} />
        </View>
      )}

      {isLocked && <PremiumLockOverlay message="Premium görev" />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm + 2,
    gap: SPACING.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
  completed: { backgroundColor: '#F0FDF4' },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: { flex: 1 },
  title: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  completedText: { textDecorationLine: 'line-through', color: COLORS.textMuted },
  description: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  rewards: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 4,
  },
  rewardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  rewardText: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  checkmark: { marginLeft: 4 },
});
