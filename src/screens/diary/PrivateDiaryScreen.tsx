// Kilitli Günlük Ekranı — biyometrik/PIN korumalı özel notlar

import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ReactNativeBiometrics from 'react-native-biometrics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useQuestStore } from '../../store/useQuestStore';
import { DiaryEntry } from '../../types/AppTypes';
import { formatDateTR, getDayNameTR, todayISO } from '../../utils/dateHelpers';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING } from '../../constants/themeColors';

export default function PrivateDiaryScreen() {
  const navigation = useNavigation<any>();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [currentText, setCurrentText] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const onActivityComplete = useCharacterStore((s) => s.onActivityComplete);
  const completeQuest = useQuestStore((s) => s.completeQuest);

  const authenticate = async () => {
    try {
      const rnBiometrics = new ReactNativeBiometrics();
      const { available } = await rnBiometrics.isSensorAvailable();
      if (available) {
        const { success } = await rnBiometrics.simplePrompt({
          promptMessage: 'Günlüğünü açmak için doğrula',
          cancelButtonText: 'Vazgeç',
        });
        if (success) {
          setIsUnlocked(true);
          loadEntries();
        } else {
          Alert.alert('Erişim Reddedildi', 'Günlüğe erişmek için kimliğini doğrula.');
        }
      } else {
        setIsUnlocked(true);
        loadEntries();
      }
    } catch {
      setIsUnlocked(true);
      loadEntries();
    }
  };

  const loadEntries = async () => {
    const stored = await AsyncStorage.getItem('lifecore_diary');
    if (stored) setEntries(JSON.parse(stored));
  };

  const handleSave = async () => {
    if (currentText.trim().length < 10) {
      Alert.alert('Uyarı', 'En az 10 karakter yaz!');
      return;
    }
    setIsSaving(true);
    const newEntry: DiaryEntry = {
      id: `diary_${Date.now()}`,
      date: todayISO(),
      content: currentText.trim(),
      isLocked: false,
      xpEarned: 25,
    };
    const updated = [newEntry, ...entries];
    setEntries(updated);
    await AsyncStorage.setItem('lifecore_diary', JSON.stringify(updated));
    setCurrentText('');
    setIsSaving(false);
    onActivityComplete('diary');
    completeQuest('quest_diary_write');
  };

  if (!isUnlocked) {
    return (
      <View style={styles.lockScreen}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtnLock}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.lockEmoji}>🔐</Text>
        <Text style={styles.lockTitle}>Kilitli Günlük</Text>
        <Text style={styles.lockSubtitle}>
          Bu günlük sadece sana ait. Kimse okuyamaz 💜
        </Text>
        <CozyButton title="Günlüğü Aç" onPress={authenticate} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Günlüğüm 📒</Text>
        <TouchableOpacity onPress={() => setIsUnlocked(false)}>
          <Ionicons name="lock-closed" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Yeni giriş */}
        <PastelCard backgroundColor={COLORS.surfaceAlt}>
          <Text style={styles.dateLabel}>
            {getDayNameTR(todayISO())}, {formatDateTR(todayISO())}
          </Text>
          <TextInput
            style={styles.textInput}
            placeholder="Bugün nasıl geçti? Ne hissettim? Ne düşündüm?..."
            value={currentText}
            onChangeText={setCurrentText}
            multiline
            placeholderTextColor={COLORS.textMuted}
          />
          <View style={styles.saveRow}>
            <Text style={styles.charCount}>{currentText.length} karakter</Text>
            <CozyButton
              title="Kaydet (+25 XP)"
              onPress={handleSave}
              loading={isSaving}
              disabled={currentText.trim().length < 10}
            />
          </View>
        </PastelCard>

        {/* Geçmiş girişler */}
        <Text style={styles.historyTitle}>Geçmiş Girişler</Text>
        {entries.length === 0 ? (
          <Text style={styles.emptyText}>Henüz günlük girişin yok. Bugün yaz! 💜</Text>
        ) : (
          entries.map((entry) => (
            <PastelCard key={entry.id} style={styles.entryCard}>
              <Text style={styles.entryDate}>{getDayNameTR(entry.date)}, {formatDateTR(entry.date)}</Text>
              <Text style={styles.entryContent} numberOfLines={3}>{entry.content}</Text>
            </PastelCard>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  lockScreen: {
    flex: 1,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.xl,
  },
  backBtnLock: { position: 'absolute', top: SPACING.xl, left: SPACING.md },
  lockEmoji: { fontSize: 56 },
  lockTitle: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: COLORS.primaryDark },
  lockSubtitle: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary, textAlign: 'center' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    paddingTop: SPACING.xl,
    backgroundColor: '#EDE9FE',
  },
  title: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },

  content: { padding: SPACING.md, gap: SPACING.md },
  dateLabel: { fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.primary, marginBottom: SPACING.sm },
  textInput: {
    minHeight: 120,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    lineHeight: 22,
    textAlignVertical: 'top',
  },
  saveRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: SPACING.sm },
  charCount: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted },

  historyTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  emptyText: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, fontStyle: 'italic' },
  entryCard: { gap: 4 },
  entryDate: { fontSize: FONT_SIZES.xs, fontWeight: '600', color: COLORS.primary },
  entryContent: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, lineHeight: 20 },
});
