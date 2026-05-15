// Regl Takvimi Ekranı

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MenstrualEntry } from '../../types/AppTypes';
import { formatDateTR, predictNextPeriod, todayISO, daysAgo } from '../../utils/dateHelpers';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

const SYMPTOMS = ['Kramp', 'Baş ağrısı', 'Şişkinlik', 'Yorgunluk', 'Ruh hali değişimi', 'Sırt ağrısı'];

export default function MenstrualCalendarScreen() {
  const navigation = useNavigation<any>();
  const [entries, setEntries] = useState<MenstrualEntry[]>([]);
  const [flowLevel, setFlowLevel] = useState<1 | 2 | 3>(2);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [isTracking, setIsTracking] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('lifecore_menstrual').then((s) => {
      if (s) setEntries(JSON.parse(s));
    });
  }, []);

  const lastEntry = entries[0];
  const nextPrediction = lastEntry ? predictNextPeriod(lastEntry.startDate) : null;

  const toggleSymptom = (s: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const handleStartTracking = async () => {
    const newEntry: MenstrualEntry = {
      id: `mens_${Date.now()}`,
      startDate: todayISO(),
      flowLevel,
      symptoms: selectedSymptoms,
    };
    const updated = [newEntry, ...entries];
    setEntries(updated);
    await AsyncStorage.setItem('lifecore_menstrual', JSON.stringify(updated));
    setIsTracking(false);
    setSelectedSymptoms([]);
  };

  const flowLabels: Record<number, string> = { 1: 'Hafif', 2: 'Orta', 3: 'Yoğun' };
  const flowColors: Record<number, string> = { 1: '#FCA5A5', 2: '#F87171', 3: '#DC2626' };

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Regl Takvimi 🌸</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        {/* Sonraki dönem tahmini */}
        <PastelCard backgroundColor="#FCE7F3">
          <Text style={styles.sectionTitle}>Sonraki Dönem Tahmini</Text>
          {nextPrediction ? (
            <>
              <Text style={styles.predictionDate}>{formatDateTR(nextPrediction)}</Text>
              <Text style={styles.predictionNote}>28 günlük döngü bazında tahmin 🌙</Text>
            </>
          ) : (
            <Text style={styles.noDataText}>
              Tahmin için en az bir dönem kaydı ekle 💜
            </Text>
          )}
        </PastelCard>

        {/* Takip başlat */}
        {!isTracking ? (
          <CozyButton
            title="Dönem Başladı 🌸"
            onPress={() => setIsTracking(true)}
            fullWidth
          />
        ) : (
          <PastelCard backgroundColor="#FFF0F3">
            <Text style={styles.sectionTitle}>Bugünkü Durumu Kaydet</Text>

            <Text style={styles.label}>Akış Yoğunluğu</Text>
            <View style={styles.flowRow}>
              {[1, 2, 3].map((level) => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.flowBtn,
                    { backgroundColor: flowColors[level] + '30', borderColor: flowLevel === level ? flowColors[level] : 'transparent' },
                  ]}
                  onPress={() => setFlowLevel(level as 1 | 2 | 3)}
                >
                  <Text style={styles.flowLabel}>{flowLabels[level]}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Belirtiler</Text>
            <View style={styles.symptomsGrid}>
              {SYMPTOMS.map((s) => (
                <TouchableOpacity
                  key={s}
                  style={[styles.symptomPill, selectedSymptoms.includes(s) && styles.symptomPillActive]}
                  onPress={() => toggleSymptom(s)}
                >
                  <Text style={[styles.symptomText, selectedSymptoms.includes(s) && styles.symptomTextActive]}>
                    {s}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.saveRow}>
              <CozyButton title="İptal" onPress={() => setIsTracking(false)} variant="ghost" />
              <CozyButton title="Kaydet" onPress={handleStartTracking} />
            </View>
          </PastelCard>
        )}

        {/* Geçmiş */}
        <Text style={styles.historyTitle}>Dönem Geçmişi</Text>
        {entries.length === 0 ? (
          <Text style={styles.noDataText}>Henüz kayıt yok.</Text>
        ) : (
          entries.map((e) => (
            <PastelCard key={e.id} style={styles.entryCard}>
              <Text style={styles.entryDate}>{formatDateTR(e.startDate)}</Text>
              <Text style={styles.entryFlow} style={{ color: flowColors[e.flowLevel] }}>
                {flowLabels[e.flowLevel]} akış
              </Text>
              {e.symptoms.length > 0 && (
                <Text style={styles.entrySymptoms}>{e.symptoms.join(', ')}</Text>
              )}
            </PastelCard>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.md, paddingTop: SPACING.xl, backgroundColor: '#FCE7F3' },
  title: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  content: { padding: SPACING.md, gap: SPACING.md },
  sectionTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  predictionDate: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.secondaryDark },
  predictionNote: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary, marginTop: 4 },
  noDataText: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, fontStyle: 'italic' },
  label: { fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.textPrimary, marginBottom: SPACING.xs },
  flowRow: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.md },
  flowBtn: { flex: 1, padding: SPACING.sm, borderRadius: BORDER_RADIUS.md, alignItems: 'center', borderWidth: 2 },
  flowLabel: { fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.textPrimary },
  symptomsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs, marginBottom: SPACING.md },
  symptomPill: { paddingHorizontal: SPACING.sm, paddingVertical: 5, borderRadius: BORDER_RADIUS.full, backgroundColor: COLORS.primaryLight, borderWidth: 1.5, borderColor: 'transparent' },
  symptomPillActive: { backgroundColor: COLORS.secondary + '30', borderColor: COLORS.secondary },
  symptomText: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary, fontWeight: '600' },
  symptomTextActive: { color: COLORS.secondaryDark },
  saveRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: SPACING.sm },
  historyTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  entryCard: { gap: 4 },
  entryDate: { fontSize: FONT_SIZES.sm, fontWeight: '700', color: COLORS.textPrimary },
  entryFlow: { fontSize: FONT_SIZES.sm, fontWeight: '600' },
  entrySymptoms: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },
});
