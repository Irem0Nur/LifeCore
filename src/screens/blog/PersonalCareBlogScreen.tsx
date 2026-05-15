// Kişisel Bakım İpuçları Blog Ekranı

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { BlogPost } from '../../types/AppTypes';
import { useQuestStore } from '../../store/useQuestStore';
import PremiumLockOverlay from '../../components/shared/PremiumLockOverlay';
import { usePremiumStore } from '../../store/usePremiumStore';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

// Statik blog içerikleri — gerçek uygulamada API'den gelir
const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog_1',
    title: 'Sabah Rutin: 5 Adımda Işıltılı Cilt',
    content: 'Sabah rutinine başlamak için 5 temel adım: Temizleme → Tonik → Serum → Nemlendirici → Güneş kremi. Her adım cildinizin ihtiyacına göre özelleştirilmeli.',
    category: 'skincare',
    readTimeMinutes: 3,
    isPremium: false,
  },
  {
    id: 'blog_2',
    title: 'Saç Dökülmesini Azaltan 7 Alışkanlık',
    content: 'Saç dökülmesi stres, beslenme eksikliği ve yanlış bakım ürünlerinden kaynaklanabilir. Düzenli saç masajı, B vitamini ve protein alımı saç sağlığını destekler.',
    category: 'haircare',
    readTimeMinutes: 4,
    isPremium: false,
  },
  {
    id: 'blog_3',
    title: 'Neden Uyku Cildinizin En İyi Arkadaşı?',
    content: 'Uyku sırasında vücut kollajen üretir ve hücre yenilenmesi gerçekleşir. 7-9 saat kaliteli uyku cildi gençleştirir, göz altı halkalarını azaltır.',
    category: 'wellness',
    readTimeMinutes: 3,
    isPremium: false,
  },
  {
    id: 'blog_4',
    title: 'Cilt İçin Süper Besinler',
    content: 'Avokado (E vitamini), yaban mersini (antioksidan), somon (omega-3) ve ıspanak (demir) cildinizi içten besler.',
    category: 'nutrition',
    readTimeMinutes: 5,
    isPremium: false,
  },
  {
    id: 'blog_5',
    title: 'Gözenek Küçültme Rehberi (Premium)',
    content: 'Geniş gözenekler için kil maskesi, niasinamid serumu ve düzenli eksfoliasyon uygulamaları...',
    category: 'skincare',
    readTimeMinutes: 6,
    isPremium: true,
  },
  {
    id: 'blog_6',
    title: 'Doğal Saç Maskesi Tarifleri (Premium)',
    content: 'Yumurta ve hindistancevizi yağı maskesi, avokado ve bal karışımı, zeytinyağı tedavisi...',
    category: 'haircare',
    readTimeMinutes: 4,
    isPremium: true,
  },
];

const CATEGORIES = [
  { id: 'all',       label: 'Tümü',    emoji: '✨' },
  { id: 'skincare',  label: 'Cilt',    emoji: '🌸' },
  { id: 'haircare',  label: 'Saç',     emoji: '💇' },
  { id: 'wellness',  label: 'Sağlık',  emoji: '💚' },
  { id: 'nutrition', label: 'Beslenme',emoji: '🥗' },
];

const CATEGORY_COLORS: Record<string, string> = {
  skincare: '#FCE7F3',
  haircare: '#FEF3C7',
  wellness: '#D1FAE5',
  nutrition: '#DBEAFE',
};

export default function PersonalCareBlogScreen() {
  const navigation = useNavigation<any>();
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isPremium = usePremiumStore((s) => s.isPremium);
  const completeQuest = useQuestStore((s) => s.completeQuest);

  const filtered = activeCategory === 'all'
    ? BLOG_POSTS
    : BLOG_POSTS.filter((p) => p.category === activeCategory);

  const handleRead = (post: BlogPost) => {
    if (post.isPremium && !isPremium) return;
    setExpandedId(expandedId === post.id ? null : post.id);
    completeQuest('quest_blog_read');
  };

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.primaryDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Bakım İpuçları 📖</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Kategori filtresi */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        <View style={styles.categoryRow}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.catPill, activeCategory === cat.id && styles.catPillActive]}
              onPress={() => setActiveCategory(cat.id)}
            >
              <Text style={styles.catEmoji}>{cat.emoji}</Text>
              <Text style={[styles.catLabel, activeCategory === cat.id && styles.catLabelActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.content}>
        {filtered.map((post) => {
          const locked = post.isPremium && !isPremium;
          const expanded = expandedId === post.id;
          return (
            <TouchableOpacity
              key={post.id}
              style={[styles.postCard, { backgroundColor: CATEGORY_COLORS[post.category] ?? COLORS.surface }]}
              onPress={() => handleRead(post)}
              activeOpacity={locked ? 1 : 0.9}
            >
              <View style={styles.postHeader}>
                <View style={styles.postMeta}>
                  <Text style={styles.postCategory}>{post.category}</Text>
                  <Text style={styles.postReadTime}>⏱ {post.readTimeMinutes} dk</Text>
                </View>
                {post.isPremium && (
                  <View style={styles.premiumBadge}>
                    <Text style={styles.premiumText}>✨ Premium</Text>
                  </View>
                )}
              </View>
              <Text style={styles.postTitle}>{post.title}</Text>
              {expanded && !locked && (
                <Text style={styles.postContent}>{post.content}</Text>
              )}
              {locked && <PremiumLockOverlay message="Premium içerik" />}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.md, paddingTop: SPACING.xl, backgroundColor: '#F0FDF4' },
  title: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.primaryDark },
  categoryScroll: { paddingVertical: SPACING.sm },
  categoryRow: { flexDirection: 'row', paddingHorizontal: SPACING.md, gap: SPACING.xs },
  catPill: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: SPACING.md, paddingVertical: 7, borderRadius: BORDER_RADIUS.full, backgroundColor: COLORS.primaryLight },
  catPillActive: { backgroundColor: COLORS.primary },
  catEmoji: { fontSize: 14 },
  catLabel: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, fontWeight: '600' },
  catLabelActive: { color: '#fff' },
  content: { padding: SPACING.md, gap: SPACING.md },
  postCard: { borderRadius: BORDER_RADIUS.lg, padding: SPACING.md, gap: SPACING.xs, overflow: 'hidden' },
  postHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  postMeta: { flexDirection: 'row', gap: SPACING.sm },
  postCategory: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted, textTransform: 'capitalize' },
  postReadTime: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted },
  premiumBadge: { backgroundColor: COLORS.premiumPurple + '20', paddingHorizontal: 6, paddingVertical: 2, borderRadius: BORDER_RADIUS.full },
  premiumText: { fontSize: 10, color: COLORS.premiumPurple, fontWeight: '700' },
  postTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary },
  postContent: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, lineHeight: 22, marginTop: SPACING.xs },
});
