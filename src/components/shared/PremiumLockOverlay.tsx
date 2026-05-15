// Premium kilidi overlay bileşeni
// Premium olmayan kullanıcılara içeriğin üstüne yerleştirilir

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, BORDER_RADIUS, FONT_SIZES, SPACING } from '../../constants/themeColors';

type Props = {
  message?: string;
};

export default function PremiumLockOverlay({ message = 'Bu özellik premium üyelere özel' }: Props) {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.overlay}>
      <Ionicons name="lock-closed" size={32} color={COLORS.premiumPurple} />
      <Text style={styles.message}>{message}</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Premium')}>
        <Text style={styles.buttonText}>Premium'a Geç ✨</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.sm,
    zIndex: 10,
  },
  message: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginHorizontal: SPACING.md,
  },
  button: {
    backgroundColor: COLORS.premiumPurple,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    marginTop: SPACING.xs,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: FONT_SIZES.sm,
  },
});
