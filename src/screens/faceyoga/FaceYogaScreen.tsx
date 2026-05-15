// Yüz Yogası Dersleri Ekranı

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useQuestStore } from '../../store/useQuestStore';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

type FaceYogaExercise = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  steps: string[];
  durationSeconds: number;
  benefit: string;
};

const FACE_YOGA_EXERCISES: FaceYogaExercise[] = [
  {
    id: 'lion_pose',
    name: 'Aslan Pozu',
    emoji: '🦁',
    description: 'Yüz kaslarını uyandıran enerjik egzersiz',
    steps: ['Derin nefes al', 'Ağzını geniş aç, dilini çıkar', '5 saniye tut', 'Tekrarla'],
    durationSeconds: 30,
    benefit: 'Yüz kaslarını güçlendirir, kan dolaşımını artırır',
  },
  {
    id: 'cheek_plumper',
    name: 'Yanak Dolgunlaştırıcı',
    emoji: '😊',
    description: 'Yanaklara hacim kazandıran egzersiz',
    steps: ['Ağzını kapat', 'Havanı bir yanaktan diğerine geçir', '10 saniye her yanda tut', '5 kez tekrarla'],
    durationSeconds: 60,
    benefit: 'Yanak kaslarını sıkılaştırır',
  },
  {
    id: 'eye_lift',
    name: 'Göz Kaldırıcı',
    emoji: '👁️',
    description: 'Göz çevresindeki sarkmaları azaltır',
    steps: ['İki parmağını kaşların altına koy', 'Gözlerini kapat', 'Karşı direnç uygula', '10 saniye tut'],
    durationSeconds: 45,
    benefit: 'Göz çevresini sıkılaştırır, yorgunluk izlerini azaltır',
  },
  {
    id: 'neck_smoother',
    name: 'Boyun Düzeltici',
    emoji: '🦢',
    description: 'Boyun ve çene hattını belirginleştirir',
    steps: ['Kafanı geriye yatır', 'Tavanı öpmeye çalış', '5 saniye tut', 'Yavaşça geri gel', '5 kez tekrarla'],
    durationSeconds: 60,
    benefit: 'Boyun kaslarını sıkılaştırır, çene hattını belirginleştirir',
  },
  {
    id: 'forehead_smoother',
    name: 'Alın Düzleştirici',
    emoji: '😌',
    description: 'Alın çizgilerini azaltan egzersiz',
    steps: ['Ellerini alnına koy', 'Kaşlarını kaldırırken ellerinle aşağı bastır', '10 saniye tut', 'Gevşe', '5 kez tekrarla'],
    durationSeconds: 60,
    benefit: 'Alın çizgilerini önler, kaş bölgesini kaldırır',
  },
];

export default function FaceYogaScreen() {
  const navigation = useNavigation<any>();
  const [activeExercise, setActiveExercise] = useState<FaceYogaExercise | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const onActivityComplete = useCharacterStore((s) => s.onActivityComplete);
  const completeQuest = useQuestStore((s) => s.completeQuest);

  const handleComplete = (exercise: FaceYogaExercise) => {
    setCompletedIds((prev) => [...prev, exercise.id]);
    setActiveExercise(null);
    onActivityComplete('quest');
    if (completedIds.length + 1 >= 3) {
      completeQuest('quest_face_yoga');
    }
  };

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Yüz Yogası ✨</Text>
        <View style={{ width: 24 }} />
      </View>

      <PastelCard backgroundColor="#FEF9C3" style={styles.introCard}>
        <Text style={styles.introText}>
          Düzenli yüz yogası ile cildinizi doğal yollarla bakımlı tutun. Her egzersiz 1-2 dakika sürer 🌸
        </Text>
        <Text style={styles.progressText}>
          {completedIds.length}/{FACE_YOGA_EXERCISES.length} egzersiz tamamlandı
        </Text>
      </PastelCard>

      {/* Aktif egzersiz */}
      {activeExercise && (
        <PastelCard backgroundColor="#FFF9C4" style={styles.activeCard}>
          <Text style={styles.activeEmoji}>{activeExercise.emoji}</Text>
          <Text style={styles.activeName}>{activeExercise.name}</Text>
          <View style={styles.stepsList}>
            {activeExercise.steps.map((step, i) => (
              <View key={i} style={styles.stepRow}>
                <View style={styles.stepDot} />
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.benefitText}>✨ {activeExercise.benefit}</Text>
          <View style={styles.activeActions}>
            <CozyButton title="Tamamlandı ✓" onPress={() => handleComplete(activeExercise)} />
            <CozyButton title="İptal" onPress={() => setActiveExercise(null)} variant="ghost" />
          </View>
        </PastelCard>
      )}

      <View style={styles.content}>
        {FACE_YOGA_EXERCISES.map((ex) => {
          const done = completedIds.includes(ex.id);
          return (
            <TouchableOpacity
              key={ex.id}
              style={[styles.exerciseCard, done && styles.doneCard]}
              onPress={() => !done && setActiveExercise(ex)}
              disabled={done}
              activeOpacity={0.8}
            >
              <Text style={styles.exerciseEmoji}>{ex.emoji}</Text>
              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>{ex.name}</Text>
                <Text style={styles.exerciseDesc} numberOfLines={1}>{ex.description}</Text>
                <Text style={styles.exerciseDuration}>⏱ ~{Math.ceil(ex.durationSeconds / 60)} dakika</Text>
              </View>
              {done ? (
                <Ionicons name="checkmark-circle" size={28} color={COLORS.successDark} />
              ) : (
                <Ionicons name="play-circle" size={28} color={COLORS.primary} />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.md, paddingTop: SPACING.xl, backgroundColor: '#FEF9C3' },
  title: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  introCard: { margin: SPACING.md, gap: SPACING.xs },
  introText: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, lineHeight: 20 },
  progressText: { fontSize: FONT_SIZES.sm, fontWeight: '700', color: COLORS.primary },
  activeCard: { margin: SPACING.md, alignItems: 'center', gap: SPACING.sm },
  activeEmoji: { fontSize: 48 },
  activeName: { fontSize: FONT_SIZES.xl, fontWeight: '700', color: COLORS.primaryDark },
  stepsList: { alignSelf: 'stretch', gap: SPACING.xs },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.xs },
  stepDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary, marginTop: 6 },
  stepText: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, flex: 1 },
  benefitText: { fontSize: FONT_SIZES.sm, color: COLORS.successDark, fontStyle: 'italic' },
  activeActions: { flexDirection: 'row', gap: SPACING.sm },
  content: { padding: SPACING.md, gap: SPACING.sm },
  exerciseCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: BORDER_RADIUS.md, padding: SPACING.md, gap: SPACING.sm },
  doneCard: { backgroundColor: '#F0FDF4' },
  exerciseEmoji: { fontSize: 32 },
  exerciseInfo: { flex: 1 },
  exerciseName: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  exerciseDesc: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary, marginTop: 2 },
  exerciseDuration: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted, marginTop: 2 },
});
