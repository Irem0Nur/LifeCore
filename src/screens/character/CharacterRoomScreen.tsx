// Karakter Odası Ekranı — karakterin yaşadığı oda, dekorasyon satın alma

import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useQuestStore } from '../../store/useQuestStore';
import CharacterAvatar from '../../components/character/CharacterAvatar';
import PastelCard from '../../components/shared/PastelCard';
import CoinBalance from '../../components/gamification/CoinBalance';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

type RoomItem = { id: string; name: string; emoji: string; cost: number; description: string; unlocked: boolean };

const ROOM_ITEMS: RoomItem[] = [
  { id: 'plant', name: 'Küçük Bitki', emoji: '🪴', cost: 20, description: 'Odana canlılık katar', unlocked: true },
  { id: 'stars', name: 'Yıldız Işıkları', emoji: '✨', cost: 50, description: 'Geceleri güzel parlar', unlocked: false },
  { id: 'pillow', name: 'Rahat Yastık', emoji: '🛋️', cost: 35, description: 'Karakterin daha iyi uyur', unlocked: false },
  { id: 'crystal', name: 'Kristal Küre', emoji: '🔮', cost: 80, description: 'Gizemli enerji verir', unlocked: false },
  { id: 'rainbow', name: 'Gökkuşağı', emoji: '🌈', cost: 100, description: 'Mutluluk +10 bonus', unlocked: false },
  { id: 'moon_lamp', name: 'Ay Lambası', emoji: '🌙', cost: 60, description: 'Uyku kalitesini artırır', unlocked: false },
];

export default function CharacterRoomScreen() {
  const navigation = useNavigation<any>();
  const character = useCharacterStore((s) => s.character);
  const coins = useQuestStore((s) => s.coins);
  const spendCoins = useQuestStore((s) => s.spendCoins);

  const handleBuyItem = (item: RoomItem) => {
    if (!item.unlocked) {
      spendCoins(item.cost);
    }
  };

  if (!character) return null;

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      {/* Başlık */}
      <LinearGradient colors={['#FDF4FF', '#F3E8FF']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.title}>{character.name}'in Odası 🏠</Text>
        <CoinBalance coins={coins} />
      </LinearGradient>

      {/* Oda önizlemesi */}
      <PastelCard backgroundColor="#FDF9FF" style={styles.roomPreview}>
        <View style={styles.roomScene}>
          <Text style={styles.roomBg}>🌸 ⭐ 🌿 ✨ 🍃</Text>
          <CharacterAvatar character={character} size="large" />
          <Text style={styles.roomBg}>🌙 💜 🌟 🎀 🍀</Text>
        </View>
        <Text style={styles.roomCaption}>Karakterin kendi köşesinde mutlu 💜</Text>
      </PastelCard>

      {/* Dekorasyon mağazası */}
      <View style={styles.content}>
        <Text style={styles.shopTitle}>Dekorasyon Mağazası 🛍️</Text>
        <Text style={styles.shopSubtitle}>Coinlerle odanı dekore et</Text>

        <View style={styles.itemGrid}>
          {ROOM_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.itemCard, item.unlocked && styles.itemUnlocked]}
              onPress={() => handleBuyItem(item)}
              disabled={item.unlocked || coins < item.cost}
            >
              <Text style={styles.itemEmoji}>{item.emoji}</Text>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDesc} numberOfLines={1}>{item.description}</Text>
              {item.unlocked ? (
                <View style={styles.ownedBadge}>
                  <Text style={styles.ownedText}>Sahipsin ✓</Text>
                </View>
              ) : (
                <View style={[styles.costBadge, coins < item.cost && styles.costBadgeDisabled]}>
                  <Text style={styles.costText}>🪙 {item.cost}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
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
  },
  backBtn: { padding: 4 },
  title: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },

  roomPreview: { margin: SPACING.md, alignItems: 'center', gap: SPACING.sm },
  roomScene: { alignItems: 'center', gap: SPACING.sm },
  roomBg: { fontSize: 20, letterSpacing: 4 },
  roomCaption: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, fontStyle: 'italic' },

  content: { padding: SPACING.md, gap: SPACING.sm },
  shopTitle: { fontSize: FONT_SIZES.xl, fontWeight: '800', color: COLORS.primaryDark },
  shopSubtitle: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },

  itemGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  itemCard: {
    width: '30%',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1.5,
    borderColor: COLORS.primaryLight,
  },
  itemUnlocked: { borderColor: COLORS.success, backgroundColor: '#F0FDF4' },
  itemEmoji: { fontSize: 28 },
  itemName: { fontSize: FONT_SIZES.xs, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center' },
  itemDesc: { fontSize: 9, color: COLORS.textMuted, textAlign: 'center' },
  ownedBadge: { backgroundColor: COLORS.success, borderRadius: BORDER_RADIUS.sm, paddingHorizontal: 6, paddingVertical: 2 },
  ownedText: { fontSize: 9, color: COLORS.successDark, fontWeight: '700' },
  costBadge: { backgroundColor: '#FFFBEB', borderRadius: BORDER_RADIUS.sm, paddingHorizontal: 6, paddingVertical: 2 },
  costBadgeDisabled: { backgroundColor: COLORS.primaryLight },
  costText: { fontSize: 9, color: COLORS.warningDark, fontWeight: '700' },
});
