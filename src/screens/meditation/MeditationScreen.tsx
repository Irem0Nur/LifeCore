// Meditasyon Ekranı — sesli/rehberli meditasyon seansları

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useQuestStore } from '../../store/useQuestStore';
import { MEDITATION_SESSIONS, MeditationSession } from '../../constants/meditationSessions';
import { usePremiumStore } from '../../store/usePremiumStore';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import PremiumLockOverlay from '../../components/shared/PremiumLockOverlay';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

export default function MeditationScreen() {
  const [selected, setSelected] = useState<MeditationSession | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isPremium = usePremiumStore((s) => s.isPremium);
  const onActivityComplete = useCharacterStore((s) => s.onActivityComplete);
  const completeQuest = useQuestStore((s) => s.completeQuest);

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const handleStart = (session: MeditationSession) => {
    setSelected(session);
    setElapsed(0);
    setIsPlaying(true);
    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        const totalSeconds = session.durationMinutes * 60;
        if (prev + 1 >= totalSeconds) {
          handleComplete(session);
          return totalSeconds;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const handleComplete = (session: MeditationSession) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsPlaying(false);
    onActivityComplete('meditation', session.durationMinutes);
    completeQuest('quest_meditation_5min');
  };

  const handleStop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsPlaying(false);
    setSelected(null);
    setElapsed(0);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={['#DBEAFE', '#EDE9FE']} style={styles.header}>
        <Text style={styles.headerEmoji}>🍃</Text>
        <Text style={styles.title}>Meditasyon</Text>
        <Text style={styles.subtitle}>Zihnini dinginleştir, karakterini besle</Text>
      </LinearGradient>

      {/* Aktif seans oynatıcısı */}
      {isPlaying && selected && (
        <PastelCard backgroundColor={selected.backgroundColor} style={styles.playerCard}>
          <Text style={styles.playerTitle}>{selected.title}</Text>
          <Text style={styles.timer}>{formatTime(elapsed)}</Text>
          <Text style={styles.totalTime}>/ {formatTime(selected.durationMinutes * 60)}</Text>
          <View style={styles.playerProgress}>
            <View
              style={[
                styles.playerBar,
                { width: `${(elapsed / (selected.durationMinutes * 60)) * 100}%` },
              ]}
            />
          </View>
          <View style={styles.playerActions}>
            <CozyButton title="Bitir ✓" onPress={() => handleComplete(selected)} variant="secondary" />
            <CozyButton title="İptal" onPress={handleStop} variant="ghost" />
          </View>
        </PastelCard>
      )}

      <View style={styles.content}>
        {MEDITATION_SESSIONS.map((session) => {
          const locked = session.isPremiumOnly && !isPremium;
          return (
            <TouchableOpacity
              key={session.id}
              style={[styles.sessionCard, { backgroundColor: session.backgroundColor }]}
              onPress={() => !locked && !isPlaying && handleStart(session)}
              activeOpacity={locked ? 1 : 0.8}
            >
              <Ionicons name={session.icon as any} size={28} color={COLORS.primaryDark} />
              <View style={styles.sessionInfo}>
                <Text style={styles.sessionTitle}>{session.title}</Text>
                <Text style={styles.sessionDesc} numberOfLines={2}>{session.description}</Text>
                <View style={styles.sessionMeta}>
                  <Text style={styles.metaText}>⏱ {session.durationMinutes} dk</Text>
                  <Text style={styles.metaText}>⭐ +{session.xpReward} XP</Text>
                  <Text style={styles.metaText}>🍖 +{session.mamaReward}</Text>
                </View>
              </View>
              <Ionicons name="play-circle" size={32} color={COLORS.primary} />
              {locked && <PremiumLockOverlay />}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { alignItems: 'center', padding: SPACING.xl, gap: SPACING.xs },
  headerEmoji: { fontSize: 48 },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: COLORS.primaryDark },
  subtitle: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },

  playerCard: { margin: SPACING.md, alignItems: 'center', gap: SPACING.sm },
  playerTitle: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  timer: { fontSize: 48, fontWeight: '800', color: COLORS.primary },
  totalTime: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted },
  playerProgress: { width: '100%', height: 6, backgroundColor: COLORS.primaryLight, borderRadius: 3, overflow: 'hidden' },
  playerBar: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 3 },
  playerActions: { flexDirection: 'row', gap: SPACING.sm },

  content: { padding: SPACING.md, gap: SPACING.sm },
  sessionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    gap: SPACING.sm,
    overflow: 'hidden',
  },
  sessionInfo: { flex: 1 },
  sessionTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  sessionDesc: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary, marginTop: 2, lineHeight: 16 },
  sessionMeta: { flexDirection: 'row', gap: SPACING.sm, marginTop: 4 },
  metaText: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },
});
