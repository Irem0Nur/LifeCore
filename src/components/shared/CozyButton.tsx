// Cozy stil buton — yuvarlak köşeli, pastel renkli

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, ActivityIndicator } from 'react-native';
import { COLORS, BORDER_RADIUS, FONT_SIZES, SPACING } from '../../constants/themeColors';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';

type Props = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  fullWidth?: boolean;
};

export default function CozyButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  fullWidth = false,
}: Props) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.base,
        styles[variant],
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? COLORS.textOnPrimary : COLORS.primary} size="small" />
      ) : (
        <Text style={[styles.text, styles[`${variant}Text`]]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  fullWidth: { width: '100%' },
  disabled: { opacity: 0.5 },

  primary: { backgroundColor: COLORS.primary },
  secondary: { backgroundColor: COLORS.secondaryLight },
  outline: { backgroundColor: 'transparent', borderWidth: 2, borderColor: COLORS.primary },
  ghost: { backgroundColor: 'transparent' },

  text: { fontSize: FONT_SIZES.md, fontWeight: '700' },
  primaryText: { color: COLORS.textOnPrimary },
  secondaryText: { color: COLORS.secondaryDark },
  outlineText: { color: COLORS.primary },
  ghostText: { color: COLORS.primary },
});
