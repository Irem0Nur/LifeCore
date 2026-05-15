// Evrim ilerleme çubuğu
// Bir sonraki aşamaya ne kadar kaldığını pastel progress bar ile gösterir

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS, FONT_SIZES, BORDER_RADIUS, SPACING } from '../../constants/themeColors';
import { stageName } from '../../utils/evolutionEngine';
import { EvolutionStage } from '../../types/CharacterTypes';
import { xpToNextStage } from '../../utils/xpCalculator';

type Props = {
  currentXP: number;
  stage: EvolutionStage;
  progressPercent: number;
};

export default function CharacterEvolutionBar({ currentXP, stage, progressPercent }: Props) {
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: progressPercent,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [progressPercent]);

  const remaining = xpToNextStage(currentXP);

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.stageLabel}>
          Aşama {stage}: {stageName(stage)}
        </Text>
        {stage < 5 ? (
          <Text style={styles.xpLabel}>+{remaining} XP → {stageName((stage + 1) as EvolutionStage)}</Text>
        ) : (
          <Text style={styles.xpLabel}>Tam Evrim! ✨</Text>
        )}
      </View>

      <View style={styles.barBackground}>
        <Animated.View
          style={[
            styles.barFill,
            {
              width: animatedWidth.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>

      <Text style={styles.percentText}>{progressPercent}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  stageLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  xpLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  barBackground: {
    height: 10,
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
  },
  percentText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginTop: 2,
    textAlign: 'right',
  },
});
