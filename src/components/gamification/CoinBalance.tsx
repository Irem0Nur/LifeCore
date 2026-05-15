// Coin bakiyesi bileşeni

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, BORDER_RADIUS, SPACING } from '../../constants/themeColors';

type Props = { coins: number };

export default function CoinBalance({ coins }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.coinEmoji}>🪙</Text>
      <Text style={styles.amount}>{coins}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFBEB',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  coinEmoji: { fontSize: 14 },
  amount: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '800',
    color: COLORS.warningDark,
  },
});
