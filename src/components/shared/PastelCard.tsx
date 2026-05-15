// Pastel köşeli kart bileşeni — uygulamanın temel UI birimi

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING } from '../../constants/themeColors';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  backgroundColor?: string;
  padding?: number;
};

export default function PastelCard({ children, style, backgroundColor, padding }: Props) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: backgroundColor ?? COLORS.surface, padding: padding ?? SPACING.md },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.lg,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
});
