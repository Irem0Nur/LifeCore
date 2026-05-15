// Kalori Hesabı Ekranı

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CalorieEntry } from '../../types/AppTypes';
import { todayISO, formatDateTR } from '../../utils/dateHelpers';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useQuestStore } from '../../store/useQuestStore';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

const MEAL_TYPES = [
  { id: 'breakfast', label: 'Kahvaltı', emoji: '🌅' },
  { id: 'lunch',     label: 'Öğle',    emoji: '☀️' },
  { id: 'dinner',    label: 'Akşam',   emoji: '🌙' },
  { id: 'snack',     label: 'Atıştır', emoji: '🍎' },
] as const;

const DAILY_GOAL = 2000;

export default function CalorieCounterScreen() {
  const navigation = useNavigation<any>();
  const [entries, setEntries] = useState<CalorieEntry[]>([]);
  const [mealName, setMealName] = useState('');
  const [calories, setCalories] = useState('');
  const [mealType, setMealType] = useState<CalorieEntry['mealType']>('breakfast');
  const onActivityComplete = useCharacterStore((s) => s.onActivityComplete);
  const completeQuest = useQuestStore((s) => s.completeQuest);

  useEffect(() => {
    AsyncStorage.getItem('lifecore_calorie').then((s) => {
      if (s) setEntries(JSON.parse(s));
    });
  }, []);

  const today = todayISO();
  const todayEntries = entries.filter((e) => e.date === today);
  const todayTotal = todayEntries.reduce((sum, e) => sum + e.calories, 0);
  const progress = Math.min(100, (todayTotal / DAILY_GOAL) * 100);

  const todayMeals = MEAL_TYPES.map((type) => ({
    ...type,
    entries: todayEntries.filter((e) => e.mealType === type.id),
    total: todayEntries.filter((e) => e.mealType === type.id).reduce((s, e) => s + e.calories, 0),
  }));

  const handleAdd = async () => {
    const cal = parseInt(calories, 10);
    if (!mealName.trim() || isNaN(cal) || cal <= 0) {
      Alert.alert('Uyarı', 'Yemek adı ve kalori değeri gir.');
      return;
    }
    const newEntry: CalorieEntry = {
      id: `cal_${Date.now()}`,
      date: today,
      mealName: mealName.trim(),
      calories: cal,
      mealType,
    };
    const updated = [newEntry, ...entries];
    setEntries(updated);
    await AsyncStorage.setItem('lifecore_calorie', JSON.stringify(updated));
    setMealName('');
    setCalories('');

    const todayCount = updated.filter((e) => e.date === today && MEAL_TYPES.map((m) => m.id).includes(e.mealType)).length;
    if (todayCount >= 3) {
      onActivityComplete('quest');
      completeQuest('quest_calorie_track');
    }
  };

  const progressColor = progress > 110 ? COLORS.error : progress > 85 ? COLORS.warning : COLORS.success;

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Kalori Takibi 🥗</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        {/* Günlük özet */}
        <PastelCard backgroundColor="#FCE7F3">
          <Text style={styles.totalCalories}>{todayTotal} kcal</Text>
          <Text style={styles.goalText}>Hedef: {DAILY_GOAL} kcal</Text>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: progressColor }]} />
          </View>
          <Text style={styles.remainText}>
            {todayTotal < DAILY_GOAL
              ? `${DAILY_GOAL - todayTotal} kcal kaldı`
              : `Hedefi ${todayTotal - DAILY_GOAL} kcal aştın`}
          </Text>
        </PastelCard>

        {/* Yemek ekle */}
        <PastelCard>
          <Text style={styles.sectionTitle}>Yemek Ekle</Text>
          <View style={styles.mealTypeRow}>
            {MEAL_TYPES.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[styles.mealTypeBtn, mealType === type.id && styles.mealTypeBtnActive]}
                onPress={() => setMealType(type.id)}
              >
                <Text style={styles.mealTypeEmoji}>{type.emoji}</Text>
                <Text style={[styles.mealTypeLabel, mealType === type.id && styles.mealTypeLabelActive]}>
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput
            style={styles.input}
            placeholder="Yemek adı (örn: Yoğurt)"
            value={mealName}
            onChangeText={setMealName}
            placeholderTextColor={COLORS.textMuted}
          />
          <TextInput
            style={styles.input}
            placeholder="Kalori (kcal)"
            value={calories}
            onChangeText={setCalories}
            keyboardType="numeric"
            placeholderTextColor={COLORS.textMuted}
          />
          <CozyButton title="Ekle" onPress={handleAdd} fullWidth />
        </PastelCard>

        {/* Öğün bazlı liste */}
        {todayMeals.map((meal) => meal.entries.length > 0 && (
          <PastelCard key={meal.id}>
            <View style={styles.mealHeader}>
              <Text style={styles.mealEmoji}>{meal.emoji}</Text>
              <Text style={styles.mealLabel}>{meal.label}</Text>
              <Text style={styles.mealTotal}>{meal.total} kcal</Text>
            </View>
            {meal.entries.map((e) => (
              <View key={e.id} style={styles.foodRow}>
                <Text style={styles.foodName}>{e.mealName}</Text>
                <Text style={styles.foodCal}>{e.calories} kcal</Text>
              </View>
            ))}
          </PastelCard>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.md, paddingTop: SPACING.xl, backgroundColor: '#FCE7F3' },
  title: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  content: { padding: SPACING.md, gap: SPACING.md },
  totalCalories: { fontSize: 40, fontWeight: '800', color: COLORS.primaryDark, textAlign: 'center' },
  goalText: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, textAlign: 'center' },
  progressBg: { height: 10, backgroundColor: COLORS.primaryLight, borderRadius: BORDER_RADIUS.full, overflow: 'hidden', marginVertical: SPACING.xs },
  progressFill: { height: '100%', borderRadius: BORDER_RADIUS.full },
  remainText: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary, textAlign: 'center' },
  sectionTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  mealTypeRow: { flexDirection: 'row', gap: SPACING.xs, marginBottom: SPACING.sm },
  mealTypeBtn: { flex: 1, alignItems: 'center', padding: SPACING.xs, borderRadius: BORDER_RADIUS.md, backgroundColor: COLORS.primaryLight, borderWidth: 1.5, borderColor: 'transparent' },
  mealTypeBtnActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '20' },
  mealTypeEmoji: { fontSize: 18 },
  mealTypeLabel: { fontSize: 9, color: COLORS.textSecondary, fontWeight: '600' },
  mealTypeLabelActive: { color: COLORS.primaryDark },
  input: { backgroundColor: COLORS.surfaceAlt, borderRadius: BORDER_RADIUS.md, padding: SPACING.sm, fontSize: FONT_SIZES.md, color: COLORS.textPrimary, borderWidth: 1.5, borderColor: COLORS.primaryLight, marginBottom: SPACING.xs },
  mealHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.xs },
  mealEmoji: { fontSize: 20 },
  mealLabel: { flex: 1, fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  mealTotal: { fontSize: FONT_SIZES.sm, fontWeight: '700', color: COLORS.secondaryDark },
  foodRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  foodName: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  foodCal: { fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.textPrimary },
});
