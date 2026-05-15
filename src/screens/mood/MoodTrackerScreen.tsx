// Ruh Hali Takip Ekranı — motivasyon chatleri ile ruh hali kaydı

import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useMoodStore } from '../../store/useMoodStore';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useQuestStore } from '../../store/useQuestStore';
import { MoodLevel } from '../../types/AppTypes';
import { getCharacterReaction } from '../../utils/moodAnalyzer';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

const MOOD_OPTIONS: { level: MoodLevel; emoji: string; label: string; color: string }[] = [
  { level: 1, emoji: '😔', label: 'Çok Kötü', color: '#FCA5A5' },
  { level: 2, emoji: '😕', label: 'Kötü',     color: '#FCD34D' },
  { level: 3, emoji: '😐', label: 'Normal',   color: '#E5E7EB' },
  { level: 4, emoji: '🙂', label: 'İyi',      color: '#86EFAC' },
  { level: 5, emoji: '😊', label: 'Harika',   color: '#FDE68A' },
];

export default function MoodTrackerScreen() {
  const navigation = useNavigation<any>();
  const [selectedLevel, setSelectedLevel] = useState<MoodLevel | null>(null);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  const addMoodEntry = useMoodStore((s) => s.addMoodEntry);
  const todayMood = useMoodStore((s) => s.todayMood);
  const onActivityComplete = useCharacterStore((s) => s.onActivityComplete);
  const completeQuest = useQuestStore((s) => s.completeQuest);

  const handleSave = () => {
    if (!selectedLevel) return;
    addMoodEntry(selectedLevel, note.trim() || undefined);
    onActivityComplete('mood');
    completeQuest('quest_mood_check');
    setSaved(true);
  };

  const reaction = selectedLevel ? getCharacterReaction(selectedLevel) : null;

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      {/* Başlık */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Ruh Halim</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.question}>Bugün nasıl hissediyorsun?</Text>

        {/* Emoji seçici */}
        <View style={styles.moodRow}>
          {MOOD_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.level}
              style={[
                styles.moodOption,
                { backgroundColor: opt.color + '50' },
                selectedLevel === opt.level && { borderColor: opt.color, borderWidth: 3 },
              ]}
              onPress={() => setSelectedLevel(opt.level)}
            >
              <Text style={styles.moodEmoji}>{opt.emoji}</Text>
              <Text style={styles.moodLabel}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Karakter tepkisi */}
        {reaction && (
          <PastelCard backgroundColor={COLORS.surfaceAlt}>
            <Text style={styles.reactionText}>{reaction}</Text>
          </PastelCard>
        )}

        {/* Not */}
        <TextInput
          style={styles.noteInput}
          placeholder="Bugün hakkında not ekle (isteğe bağlı)..."
          value={note}
          onChangeText={setNote}
          multiline
          placeholderTextColor={COLORS.textMuted}
        />

        {saved ? (
          <PastelCard backgroundColor="#F0FDF4">
            <Text style={styles.savedText}>✓ Ruh halin kaydedildi! Karakterin teşekkür eder 💜</Text>
          </PastelCard>
        ) : (
          <CozyButton
            title="Kaydet"
            onPress={handleSave}
            fullWidth
            disabled={!selectedLevel}
          />
        )}

        {/* Son 7 gün geçmişi */}
        <Text style={styles.historyTitle}>Son Kayıtlar</Text>
        {useMoodStore.getState().entries.slice(0, 7).map((entry) => (
          <View key={entry.id} style={styles.historyItem}>
            <Text style={styles.historyEmoji}>{entry.emoji}</Text>
            <View>
              <Text style={styles.historyDate}>{entry.date}</Text>
              {entry.note ? <Text style={styles.historyNote}>{entry.note}</Text> : null}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    paddingTop: SPACING.xl,
    backgroundColor: '#FEF3C7',
  },
  title: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  content: { padding: SPACING.md, gap: SPACING.md },
  question: { fontSize: FONT_SIZES.xl, fontWeight: '700', color: COLORS.textPrimary },
  moodRow: { flexDirection: 'row', justifyContent: 'space-between' },
  moodOption: {
    flex: 1,
    marginHorizontal: 3,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  moodEmoji: { fontSize: 28 },
  moodLabel: { fontSize: 9, color: COLORS.textSecondary, textAlign: 'center', fontWeight: '600' },
  reactionText: { fontSize: FONT_SIZES.md, color: COLORS.primaryDark, fontWeight: '600', textAlign: 'center' },
  noteInput: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    borderWidth: 1.5,
    borderColor: COLORS.primaryLight,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  savedText: { fontSize: FONT_SIZES.sm, color: COLORS.successDark, fontWeight: '600', textAlign: 'center' },
  historyTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginTop: SPACING.sm },
  historyItem: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, paddingVertical: SPACING.xs },
  historyEmoji: { fontSize: 24 },
  historyDate: { fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.textPrimary },
  historyNote: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },
});
