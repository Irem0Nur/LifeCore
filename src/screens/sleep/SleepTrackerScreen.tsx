// Uyku Takip Ekranı

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SleepEntry } from '../../types/AppTypes';
import { calculateSleepHours, formatSleepDuration, formatDateTR, todayISO } from '../../utils/dateHelpers';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useQuestStore } from '../../store/useQuestStore';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

const TIME_OPTIONS = ['21:00','21:30','22:00','22:30','23:00','23:30','00:00','00:30','01:00','01:30'];
const WAKE_OPTIONS = ['05:00','05:30','06:00','06:30','07:00','07:30','08:00','08:30','09:00','09:30'];

export default function SleepTrackerScreen() {
  const navigation = useNavigation<any>();
  const [bedTime, setBedTime] = useState('23:00');
  const [wakeTime, setWakeTime] = useState('07:00');
  const [entries, setEntries] = useState<SleepEntry[]>([]);
  const onActivityComplete = useCharacterStore((s) => s.onActivityComplete);
  const completeQuest = useQuestStore((s) => s.completeQuest);

  useEffect(() => {
    AsyncStorage.getItem('lifecore_sleep').then((s) => {
      if (s) setEntries(JSON.parse(s));
    });
  }, []);

  const hours = calculateSleepHours(bedTime, wakeTime);

  const getSleepQuality = (): { label: string; color: string; quality: 1 | 2 | 3 } => {
    if (hours >= 7.5) return { label: 'İyi 😴', color: COLORS.success, quality: 3 };
    if (hours >= 6)   return { label: 'Orta 😐', color: COLORS.warning, quality: 2 };
    return { label: 'Az 😔', color: COLORS.error, quality: 1 };
  };

  const handleSave = async () => {
    const q = getSleepQuality();
    const newEntry: SleepEntry = {
      id: `sleep_${Date.now()}`,
      date: todayISO(),
      bedTime,
      wakeTime,
      durationHours: hours,
      quality: q.quality,
    };
    const updated = [newEntry, ...entries];
    setEntries(updated);
    await AsyncStorage.setItem('lifecore_sleep', JSON.stringify(updated));
    onActivityComplete('sleep');
    completeQuest('quest_sleep_log');
  };

  const q = getSleepQuality();

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Uyku Takibi 🌙</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        {/* Özet */}
        <PastelCard backgroundColor="#EDE9FE">
          <Text style={styles.durationBig}>{formatSleepDuration(hours)}</Text>
          <Text style={[styles.qualityLabel, { color: q.color }]}>{q.label}</Text>
          <Text style={styles.tip}>
            {hours >= 7.5
              ? 'Harika! Karakterin de enerjili ⚡'
              : hours >= 6
              ? 'Biraz daha uyumaya çalış 💜'
              : '7-9 saat uyku önerilen süre 🌙'}
          </Text>
        </PastelCard>

        {/* Yatış saati */}
        <View>
          <Text style={styles.sectionLabel}>Yatış Saati 🌙</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.timeRow}>
              {TIME_OPTIONS.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.timePill, bedTime === t && styles.timePillActive]}
                  onPress={() => setBedTime(t)}
                >
                  <Text style={[styles.timeText, bedTime === t && styles.timeTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Uyanış saati */}
        <View>
          <Text style={styles.sectionLabel}>Uyanış Saati ☀️</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.timeRow}>
              {WAKE_OPTIONS.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.timePill, wakeTime === t && styles.timePillActive]}
                  onPress={() => setWakeTime(t)}
                >
                  <Text style={[styles.timeText, wakeTime === t && styles.timeTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        <CozyButton title="Kaydet (+15 XP)" onPress={handleSave} fullWidth />

        {/* Geçmiş */}
        <Text style={styles.historyTitle}>Son Uyku Kayıtları</Text>
        {entries.slice(0, 5).map((e) => (
          <View key={e.id} style={styles.entryRow}>
            <Text style={styles.entryDate}>{formatDateTR(e.date)}</Text>
            <Text style={styles.entryDuration}>{formatSleepDuration(e.durationHours)}</Text>
            <Text style={[styles.entryQuality, { color: e.quality === 3 ? COLORS.successDark : e.quality === 2 ? COLORS.warningDark : COLORS.errorDark }]}>
              {['', 'Az', 'Orta', 'İyi'][e.quality]}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.md, paddingTop: SPACING.xl, backgroundColor: '#EDE9FE' },
  title: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  content: { padding: SPACING.md, gap: SPACING.md },
  durationBig: { fontSize: 40, fontWeight: '800', color: COLORS.primaryDark, textAlign: 'center' },
  qualityLabel: { fontSize: FONT_SIZES.lg, fontWeight: '600', textAlign: 'center' },
  tip: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, textAlign: 'center', marginTop: 4 },
  sectionLabel: { fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.textPrimary, marginBottom: SPACING.xs },
  timeRow: { flexDirection: 'row', gap: SPACING.xs },
  timePill: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, borderRadius: BORDER_RADIUS.full, backgroundColor: COLORS.primaryLight, borderWidth: 1.5, borderColor: 'transparent' },
  timePillActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primaryDark },
  timeText: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, fontWeight: '600' },
  timeTextActive: { color: '#fff' },
  historyTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  entryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: SPACING.xs, borderBottomWidth: 1, borderBottomColor: COLORS.primaryLight },
  entryDate: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, flex: 1 },
  entryDuration: { fontSize: FONT_SIZES.sm, fontWeight: '700', color: COLORS.textPrimary },
  entryQuality: { fontSize: FONT_SIZES.sm, fontWeight: '600', width: 40, textAlign: 'right' },
});
