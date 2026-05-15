// Streak sayacı bileşeni — alev animasyonlu

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, FONT_SIZES, BORDER_RADIUS, SPACING } from '../../constants/themeColors';

type Props = {
  streak: number;
  isActiveToday: boolean;
};

export default function StreakCounter({ streak, isActiveToday }: Props) {
  const color = streak > 0 && isActiveToday ? COLORS.streakOrange : COLORS.textMuted;

  return (
    <View style={styles.container}>
      <Ionicons name="flame" size={20} color={color} />
      <Text style={[styles.count, { color }]}>{streak}</Text>
      <Text style={styles.label}>gün seri</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF7ED',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  count: {
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
  },
  label: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
});
