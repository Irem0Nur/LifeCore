// Premium Yükseltme Ekranı — "zorunlu değil, konforlu" yaklaşım

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { usePremiumStore } from '../../store/usePremiumStore';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

const FREE_FEATURES = [
  'Temel meditasyon seansları',
  'Günlük görevler',
  'Mood takibi',
  'Kilitli günlük',
  'Temel karakter sistemi',
  'Nefes egzersizleri',
  'Yüz yogası dersleri',
  'Kalori takibi',
  'Bakım blog yazıları',
];

const PREMIUM_FEATURES = [
  { icon: '🧘', text: 'Derin meditasyon & özel sesler' },
  { icon: '🤖', text: 'AI mood analizi & companion' },
  { icon: '✨', text: 'Özel premium karakterler' },
  { icon: '📖', text: 'Sınırsız günlük geçmişi' },
  { icon: '🏠', text: 'Premium oda dekorasyonları' },
  { icon: '🎵', text: 'Kristal kase & lo-fi müzikler' },
  { icon: '🌸', text: 'Regl tahmin analizi' },
  { icon: '📊', text: 'Gelişmiş sağlık analizleri' },
];

type PlanOption = { id: string; label: string; price: string; period: string; badge?: string; months: number };

const PLANS: PlanOption[] = [
  { id: 'monthly', label: 'Aylık', price: '₺69', period: '/ay', months: 1 },
  { id: 'yearly',  label: 'Yıllık', price: '₺499', period: '/yıl', badge: '%40 İndirim', months: 12 },
];

export default function PremiumUpgradeScreen() {
  const navigation = useNavigation<any>();
  const [selectedPlan, setSelectedPlan] = useState<string>('yearly');
  const { isPremium, activatePremium } = usePremiumStore();

  const handleSubscribe = () => {
    // TODO: Gerçek ödeme entegrasyonu (RevenueCat veya Stripe)
    const plan = PLANS.find((p) => p.id === selectedPlan)!;
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + plan.months);

    Alert.alert(
      'Premium Aktif!',
      `${plan.label} plan başarıyla aktif edildi. Hoş geldin! ✨`,
      [{ text: 'Harika! 💜', onPress: () => { activatePremium(plan.id as any, expiresAt.toISOString()); navigation.goBack(); } }]
    );
  };

  if (isPremium) {
    return (
      <View style={styles.premiumActiveScreen}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.premiumActiveEmoji}>👑</Text>
        <Text style={styles.premiumActiveTitle}>Premium Üyesin!</Text>
        <Text style={styles.premiumActiveText}>Tüm premium özelliklere erişimin var. Teşekkürler! 💜</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={['#7C3AED', '#C084FC']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerEmoji}>✨</Text>
        <Text style={styles.headerTitle}>LifeCore Premium</Text>
        <Text style={styles.headerSubtitle}>
          Kendine yatırım yap. Zorunlu değil, çok daha konforlu! 💜
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        {/* Plan seçimi */}
        <Text style={styles.sectionTitle}>Plan Seç</Text>
        <View style={styles.plansRow}>
          {PLANS.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[styles.planCard, selectedPlan === plan.id && styles.planCardActive]}
              onPress={() => setSelectedPlan(plan.id)}
            >
              {plan.badge && (
                <View style={styles.planBadge}>
                  <Text style={styles.planBadgeText}>{plan.badge}</Text>
                </View>
              )}
              <Text style={styles.planLabel}>{plan.label}</Text>
              <Text style={styles.planPrice}>{plan.price}</Text>
              <Text style={styles.planPeriod}>{plan.period}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <CozyButton title="Premium'a Geç ✨" onPress={handleSubscribe} fullWidth />

        <Text style={styles.disclaimer}>
          İstediğin zaman iptal edebilirsin. Hiçbir gizli ücret yok.
        </Text>

        {/* Premium özellikler */}
        <Text style={styles.sectionTitle}>Premium'da Ne Var?</Text>
        {PREMIUM_FEATURES.map((f, i) => (
          <View key={i} style={styles.featureRow}>
            <Text style={styles.featureIcon}>{f.icon}</Text>
            <Text style={styles.featureText}>{f.text}</Text>
            <Ionicons name="checkmark-circle" size={18} color={COLORS.premiumPurple} />
          </View>
        ))}

        {/* Ücretsiz özellikler */}
        <Text style={styles.sectionTitle}>Ücretsiz Devam Eder</Text>
        {FREE_FEATURES.map((f, i) => (
          <View key={i} style={styles.freeFeatureRow}>
            <Ionicons name="checkmark" size={16} color={COLORS.successDark} />
            <Text style={styles.freeFeatureText}>{f}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.lg, paddingTop: SPACING.xl + 8, alignItems: 'center', gap: SPACING.sm },
  backBtn: { position: 'absolute', top: SPACING.xl, left: SPACING.md, zIndex: 1 },
  headerEmoji: { fontSize: 48, marginTop: SPACING.xl },
  headerTitle: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: '#fff' },
  headerSubtitle: { fontSize: FONT_SIZES.sm, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 20 },

  content: { padding: SPACING.md, gap: SPACING.md },
  sectionTitle: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.textPrimary, marginTop: SPACING.sm },

  plansRow: { flexDirection: 'row', gap: SPACING.sm },
  planCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    position: 'relative',
    overflow: 'hidden',
  },
  planCardActive: { borderColor: COLORS.premiumPurple, backgroundColor: '#F3E8FF' },
  planBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.premiumPurple,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderBottomLeftRadius: BORDER_RADIUS.sm,
  },
  planBadgeText: { fontSize: 9, color: '#fff', fontWeight: '700' },
  planLabel: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, fontWeight: '600' },
  planPrice: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: COLORS.premiumPurple },
  planPeriod: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted },

  disclaimer: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted, textAlign: 'center' },

  featureRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, paddingVertical: 6 },
  featureIcon: { fontSize: 20, width: 28 },
  featureText: { flex: 1, fontSize: FONT_SIZES.sm, color: COLORS.textPrimary, fontWeight: '500' },

  freeFeatureRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, paddingVertical: 4 },
  freeFeatureText: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },

  premiumActiveScreen: { flex: 1, backgroundColor: COLORS.premiumPurple, justifyContent: 'center', alignItems: 'center', gap: SPACING.md, padding: SPACING.xl },
  premiumActiveEmoji: { fontSize: 64 },
  premiumActiveTitle: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: '#fff' },
  premiumActiveText: { fontSize: FONT_SIZES.md, color: 'rgba(255,255,255,0.85)', textAlign: 'center' },
});
