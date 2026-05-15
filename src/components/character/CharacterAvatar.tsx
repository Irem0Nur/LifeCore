// Karakter avatar bileşeni
// Karakterin mevcut aşamasını ve ruh halini emoji+renk ile gösterir

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { CharacterState } from '../../types/CharacterTypes';
import { CHARACTER_DEFINITIONS } from '../../constants/characterData';
import { COLORS, BORDER_RADIUS } from '../../constants/themeColors';

type Props = {
  character: CharacterState;
  size?: 'small' | 'medium' | 'large';
};

const SIZE_MAP = { small: 60, medium: 100, large: 140 };
const EMOJI_SIZE_MAP = { small: 28, medium: 48, large: 64 };

export default function CharacterAvatar({ character, size = 'medium' }: Props) {
  const definition = CHARACTER_DEFINITIONS.find((c) => c.id === character.typeId);
  const emoji = definition?.stageEmojis[character.stage] ?? '🥚';

  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Mutlu karakterde hafif zıplama animasyonu
    if (character.mood === 'mutlu' || character.mood === 'enerjik') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounceAnim, { toValue: -6, duration: 400, useNativeDriver: true }),
          Animated.timing(bounceAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
        ])
      ).start();
    } else {
      bounceAnim.setValue(0);
    }
  }, [character.mood]);

  const containerSize = SIZE_MAP[size];
  const emojiSize = EMOJI_SIZE_MAP[size];
  const bgColor = definition?.primaryColor + '30' ?? COLORS.primaryLight;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: containerSize,
          height: containerSize,
          borderRadius: containerSize / 2,
          backgroundColor: bgColor,
          borderColor: definition?.primaryColor ?? COLORS.primary,
          transform: [{ translateY: bounceAnim }],
        },
      ]}
    >
      <Text style={{ fontSize: emojiSize }}>{emoji}</Text>

      {/* Ruh hali göstergesi */}
      {size !== 'small' && (
        <View style={[styles.moodDot, { backgroundColor: getMoodColor(character.mood) }]} />
      )}
    </Animated.View>
  );
}

function getMoodColor(mood: CharacterState['mood']): string {
  const map: Record<CharacterState['mood'], string> = {
    mutlu:   COLORS.moodHappy,
    enerjik: COLORS.moodEnergetic,
    sakin:   COLORS.moodCalm,
    normal:  COLORS.moodNeutral,
    uykulu:  COLORS.moodSad,
    üzgün:   COLORS.error,
  };
  return map[mood] ?? COLORS.moodNeutral;
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  moodDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: 'absolute',
    bottom: 4,
    right: 4,
    borderWidth: 1.5,
    borderColor: '#fff',
  },
});
