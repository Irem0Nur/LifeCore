// Karakterin mama/mutluluk/enerji göstergeleri
// Üç ayrı renkli çubuk ile stat durumunu gösterir

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, FONT_SIZES, BORDER_RADIUS, SPACING } from '../../constants/themeColors';

type StatBarProps = {
  icon: string;
  label: string;
  value: number;
  color: string;
};

function StatBar({ icon, label, value, color }: StatBarProps) {
  return (
    <View style={styles.statRow}>
      <Ionicons name={icon as any} size={16} color={color} />
      <Text style={styles.statLabel}>{label}</Text>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
    </View>
  );
}

type Props = {
  mamaLevel: number;
  happiness: number;
  energy: number;
};

export default function CharacterMoodIndicator({ mamaLevel, happiness, energy }: Props) {
  return (
    <View style={styles.container}>
      <StatBar icon="restaurant"  label="Mama"    value={mamaLevel}  color={COLORS.secondary} />
      <StatBar icon="heart"       label="Mutluluk" value={happiness}  color={COLORS.error} />
      <StatBar icon="flash"       label="Enerji"   value={energy}     color={COLORS.xpGold} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: SPACING.xs + 2 },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  statLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    width: 56,
  },
  barBg: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: BORDER_RADIUS.full,
  },
  statValue: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    width: 24,
    textAlign: 'right',
  },
});
