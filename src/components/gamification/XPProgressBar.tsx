// XP ilerleme çubuğu — altın renkli, animasyonlu

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, FONT_SIZES, BORDER_RADIUS, SPACING } from '../../constants/themeColors';

type Props = {
  currentXP: number;
  progressPercent: number;
};

export default function XPProgressBar({ currentXP, progressPercent }: Props) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: progressPercent,
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [progressPercent]);

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <View style={styles.xpBadge}>
          <Ionicons name="star" size={12} color={COLORS.xpGold} />
          <Text style={styles.xpText}>{currentXP} XP</Text>
        </View>
        <Text style={styles.percentText}>{progressPercent}%</Text>
      </View>
      <View style={styles.barBg}>
        <Animated.View
          style={[
            styles.barFill,
            {
              width: anim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  xpText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.xpGold,
  },
  percentText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
  },
  barBg: {
    height: 8,
    backgroundColor: '#FEF3C7',
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: COLORS.xpGold,
    borderRadius: BORDER_RADIUS.full,
  },
});
