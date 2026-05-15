// Karakter Ekranı — karakter seçimi, evrim ve besleme

import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Modal, TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useQuestStore } from '../../store/useQuestStore';
import CharacterAvatar from '../../components/character/CharacterAvatar';
import CharacterEvolutionBar from '../../components/character/CharacterEvolutionBar';
import CharacterMoodIndicator from '../../components/character/CharacterMoodIndicator';
import XPProgressBar from '../../components/gamification/XPProgressBar';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import { CHARACTER_DEFINITIONS } from '../../constants/characterData';
import { CharacterTypeId } from '../../types/CharacterTypes';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, GRADIENTS } from '../../constants/themeColors';
import { stageProgressPercent } from '../../utils/xpCalculator';

export default function CharacterScreen() {
  const { character, hasChosenCharacter, createCharacter, feedCharacter } = useCharacterStore();
  const coins = useQuestStore((s) => s.coins);
  const spendCoins = useQuestStore((s) => s.spendCoins);

  const [showCreateModal, setShowCreateModal] = useState(!hasChosenCharacter);
  const [selectedType, setSelectedType] = useState<CharacterTypeId>('pirako');
  const [characterName, setCharacterName] = useState('');

  const handleCreate = () => {
    if (!characterName.trim()) return;
    createCharacter(selectedType, characterName.trim());
    setShowCreateModal(false);
  };

  const handleFeed = () => {
    if (coins < 5) return;
    spendCoins(5);
    feedCharacter(20);
  };

  if (!hasChosenCharacter || showCreateModal) {
    return (
      <Modal visible animationType="slide">
        <LinearGradient colors={GRADIENTS.character as any} style={styles.modalGradient}>
          <ScrollView contentContainerStyle={styles.modalScroll}>
            <Text style={styles.modalTitle}>Karakterini Seç! 🥚</Text>
            <Text style={styles.modalSubtitle}>Her biri farklı kişiliğe sahip 8 yaratık seni bekliyor</Text>

            <View style={styles.characterGrid}>
              {CHARACTER_DEFINITIONS.map((def) => (
                <TouchableOpacity
                  key={def.id}
                  style={[
                    styles.characterOption,
                    { borderColor: def.primaryColor, backgroundColor: def.primaryColor + '15' },
                    selectedType === def.id && { borderWidth: 3, backgroundColor: def.primaryColor + '30' },
                  ]}
                  onPress={() => setSelectedType(def.id)}
                >
                  <Text style={styles.characterOptionEmoji}>{def.stageEmojis[5]}</Text>
                  <Text style={styles.characterOptionName}>{def.name}</Text>
                  <Text style={styles.characterOptionDesc} numberOfLines={2}>{def.description}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.nameLabel}>Karakterine bir isim ver:</Text>
            <TextInput
              style={styles.nameInput}
              placeholder="örn: Starlight, Coco, Mochi..."
              value={characterName}
              onChangeText={setCharacterName}
              placeholderTextColor={COLORS.textMuted}
            />

            <CozyButton
              title="Karakterimi Oluştur ✨"
              onPress={handleCreate}
              fullWidth
              disabled={!characterName.trim()}
            />
          </ScrollView>
        </LinearGradient>
      </Modal>
    );
  }

  if (!character) return null;

  const progress = stageProgressPercent(character.xp);

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={GRADIENTS.character as any} style={styles.header}>
        <CharacterAvatar character={character} size="large" />
        <Text style={styles.name}>{character.name}</Text>
        <Text style={styles.type}>
          {CHARACTER_DEFINITIONS.find((d) => d.id === character.typeId)?.name}
        </Text>
        <Text style={styles.moodText}>
          {getMoodEmoji(character.mood)} {character.mood}
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <PastelCard>
          <XPProgressBar currentXP={character.xp} progressPercent={progress} />
          <View style={styles.spacer} />
          <CharacterEvolutionBar
            currentXP={character.xp}
            stage={character.stage}
            progressPercent={progress}
          />
        </PastelCard>

        <PastelCard>
          <Text style={styles.sectionTitle}>Karakter Durumu</Text>
          <CharacterMoodIndicator
            mamaLevel={character.mamaLevel}
            happiness={character.happiness}
            energy={character.energy}
          />
        </PastelCard>

        <PastelCard style={styles.feedCard}>
          <Text style={styles.sectionTitle}>Besle 🍖</Text>
          <Text style={styles.feedDesc}>
            Karakterini besleyerek mutluluk ve mama seviyesini artır.
          </Text>
          <View style={styles.feedRow}>
            <Text style={styles.coinCost}>Maliyet: 5 🪙 ({coins} bakiye)</Text>
            <CozyButton
              title="Besle +20"
              onPress={handleFeed}
              disabled={coins < 5 || character.mamaLevel >= 100}
              variant="secondary"
            />
          </View>
        </PastelCard>

        <CozyButton
          title="Karakterini Değiştir"
          onPress={() => setShowCreateModal(true)}
          variant="outline"
          fullWidth
        />
      </View>
    </ScrollView>
  );
}

function getMoodEmoji(mood: string): string {
  const map: Record<string, string> = {
    mutlu: '😊', enerjik: '⚡', sakin: '😌', normal: '🙂', uykulu: '😴', üzgün: '😔',
  };
  return map[mood] ?? '🙂';
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { alignItems: 'center', padding: SPACING.xl, gap: SPACING.sm },
  name: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: COLORS.primaryDark },
  type: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary },
  moodText: { fontSize: FONT_SIZES.md, color: COLORS.primaryDark, fontWeight: '600' },
  content: { padding: SPACING.md, gap: SPACING.md },
  sectionTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  spacer: { height: SPACING.sm },
  feedCard: { gap: SPACING.sm },
  feedDesc: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  feedRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  coinCost: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },

  // Modal stilleri
  modalGradient: { flex: 1 },
  modalScroll: { padding: SPACING.lg, gap: SPACING.md },
  modalTitle: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: COLORS.primaryDark, textAlign: 'center' },
  modalSubtitle: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, textAlign: 'center' },
  characterGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  characterOption: {
    width: '47%',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    alignItems: 'center',
    borderWidth: 1.5,
    gap: 4,
  },
  characterOptionEmoji: { fontSize: 36 },
  characterOptionName: { fontSize: FONT_SIZES.sm, fontWeight: '700', color: COLORS.textPrimary },
  characterOptionDesc: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary, textAlign: 'center' },
  nameLabel: { fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.textPrimary },
  nameInput: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    borderWidth: 1.5,
    borderColor: COLORS.primaryLight,
  },
});
