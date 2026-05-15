// Nefes Egzersizi Ekranı — animasyonlu rehberli nefes tekniği

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { BREATHING_TECHNIQUES, BreathingTechnique } from '../../constants/meditationSessions';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useQuestStore } from '../../store/useQuestStore';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

type Phase = 'inhale' | 'hold' | 'exhale' | 'holdAfter' | 'idle';

export default function BreathingExerciseScreen() {
  const navigation = useNavigation<any>();
  const [selected, setSelected] = useState<BreathingTechnique | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [countdown, setCountdown] = useState(0);
  const [round, setRound] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const circleAnim = useRef(new Animated.Value(0.7)).current;
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const onActivityComplete = useCharacterStore((s) => s.onActivityComplete);
  const completeQuest = useQuestStore((s) => s.completeQuest);

  const PHASE_LABELS: Record<Phase, string> = {
    inhale: 'Nefes Al', hold: 'Tut', exhale: 'Nefes Ver', holdAfter: 'Bekle', idle: 'Hazır',
  };

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const runPhase = (tech: BreathingTechnique, currentRound: number) => {
    const phases: { name: Phase; duration: number }[] = [
      { name: 'inhale',    duration: tech.inhaleSeconds },
      { name: 'hold',      duration: tech.holdSeconds },
      { name: 'exhale',    duration: tech.exhaleSeconds },
      { name: 'holdAfter', duration: tech.holdAfterExhaleSeconds },
    ].filter((p) => p.duration > 0);

    let phaseIndex = 0;
    let remaining = phases[0].duration;

    setPhase(phases[0].name);
    setCountdown(remaining);
    animateCircle(phases[0].name);

    timerRef.current = setInterval(() => {
      remaining -= 1;
      setCountdown(remaining);

      if (remaining <= 0) {
        phaseIndex += 1;
        if (phaseIndex >= phases.length) {
          const nextRound = currentRound + 1;
          setRound(nextRound);
          if (nextRound >= tech.rounds) {
            handleComplete(tech);
            return;
          }
          phaseIndex = 0;
          currentRound = nextRound;
        }
        remaining = phases[phaseIndex].duration;
        setPhase(phases[phaseIndex].name);
        setCountdown(remaining);
        animateCircle(phases[phaseIndex].name);
      }
    }, 1000);
  };

  const animateCircle = (p: Phase) => {
    const toValue = p === 'inhale' ? 1.2 : p === 'exhale' ? 0.6 : 0.9;
    Animated.timing(circleAnim, { toValue, duration: 800, useNativeDriver: true }).start();
  };

  const handleStart = (tech: BreathingTechnique) => {
    setSelected(tech);
    setRound(0);
    setIsActive(true);
    runPhase(tech, 0);
  };

  const handleComplete = (tech: BreathingTechnique) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsActive(false);
    setPhase('idle');
    onActivityComplete('breathing', tech.rounds * (tech.inhaleSeconds + tech.holdSeconds + tech.exhaleSeconds) / 60);
    completeQuest('quest_breathing_exercise');
  };

  const handleStop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsActive(false);
    setSelected(null);
    setPhase('idle');
  };

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Nefes Egzersizleri 💨</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Aktif seans */}
      {isActive && selected && (
        <View style={styles.activeContainer}>
          <Animated.View
            style={[
              styles.breathCircle,
              { backgroundColor: selected.color, transform: [{ scale: circleAnim }] },
            ]}
          >
            <Text style={styles.phaseLabel}>{PHASE_LABELS[phase]}</Text>
            <Text style={styles.countdown}>{countdown}</Text>
          </Animated.View>
          <Text style={styles.roundText}>Tur {round + 1} / {selected.rounds}</Text>
          <CozyButton title="Durdur" onPress={handleStop} variant="outline" />
        </View>
      )}

      {/* Teknik listesi */}
      {!isActive && (
        <View style={styles.content}>
          <Text style={styles.listTitle}>Bir teknik seç:</Text>
          {BREATHING_TECHNIQUES.map((tech) => (
            <PastelCard key={tech.id} backgroundColor={tech.color} style={styles.techCard}>
              <View style={styles.techHeader}>
                <Ionicons name={tech.icon as any} size={24} color={COLORS.primaryDark} />
                <Text style={styles.techName}>{tech.name}</Text>
              </View>
              <Text style={styles.techDesc}>{tech.description}</Text>
              <Text style={styles.techBenefit}>{tech.benefit}</Text>
              <View style={styles.techMeta}>
                <Text style={styles.techMetaText}>
                  {tech.inhaleSeconds}s nefes al · {tech.holdSeconds > 0 ? `${tech.holdSeconds}s tut · ` : ''}{tech.exhaleSeconds}s ver
                </Text>
                <Text style={styles.techMetaText}>{tech.rounds} tur</Text>
              </View>
              <CozyButton title="Başla" onPress={() => handleStart(tech)} />
            </PastelCard>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.md, paddingTop: SPACING.xl, backgroundColor: '#DBEAFE' },
  title: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  activeContainer: { alignItems: 'center', padding: SPACING.xl, gap: SPACING.lg },
  breathCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  phaseLabel: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  countdown: { fontSize: 48, fontWeight: '800', color: COLORS.primaryDark },
  roundText: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary, fontWeight: '600' },
  content: { padding: SPACING.md, gap: SPACING.md },
  listTitle: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.textPrimary },
  techCard: { gap: SPACING.sm },
  techHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  techName: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  techDesc: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  techBenefit: { fontSize: FONT_SIZES.xs, color: COLORS.successDark, fontStyle: 'italic' },
  techMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  techMetaText: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted },
});
