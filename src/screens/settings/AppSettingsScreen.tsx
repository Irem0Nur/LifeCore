// Uygulama Ayarları Ekranı

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/useAuthStore';
import { usePremiumStore } from '../../store/usePremiumStore';
import { useStreakStore } from '../../store/useStreakStore';
import { useNotifications } from '../../hooks/useNotifications';
import PastelCard from '../../components/shared/PastelCard';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants/themeColors';

type SettingRowProps = {
  icon: string;
  label: string;
  value?: boolean;
  onToggle?: (v: boolean) => void;
  onPress?: () => void;
  rightText?: string;
  color?: string;
  isDestructive?: boolean;
};

function SettingRow({ icon, label, value, onToggle, onPress, rightText, color, isDestructive }: SettingRowProps) {
  return (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} disabled={!onPress && !onToggle}>
      <View style={[styles.settingIcon, { backgroundColor: (color ?? COLORS.primaryLight) + '40' }]}>
        <Ionicons name={icon as any} size={18} color={color ?? COLORS.primary} />
      </View>
      <Text style={[styles.settingLabel, isDestructive && styles.destructiveText]}>{label}</Text>
      {onToggle !== undefined && value !== undefined ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: COLORS.primaryLight, true: COLORS.primary }}
          thumbColor="#fff"
        />
      ) : rightText ? (
        <Text style={styles.settingRight}>{rightText}</Text>
      ) : (
        <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
      )}
    </TouchableOpacity>
  );
}

export default function AppSettingsScreen() {
  const navigation = useNavigation<any>();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const updateNotifications = useAuthStore((s) => s.updateNotificationSettings);
  const isPremium = usePremiumStore((s) => s.isPremium);
  const { currentStreak, longestStreak, totalActiveDays } = useStreakStore();
  const { scheduleDailyReminder } = useNotifications();

  const notifSettings = user?.notifications ?? {
    dailyReminder: true,
    reminderTime: '09:00',
    questReminders: true,
    streakAlerts: true,
    meditationReminders: false,
  };

  const updateSetting = (key: string, value: boolean) => {
    const updated = { ...notifSettings, [key]: value };
    updateNotifications(updated);
    if (key === 'dailyReminder' && value) {
      const [h, m] = notifSettings.reminderTime.split(':').map(Number);
      scheduleDailyReminder(h, m);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Çıkış Yap',
      'Çıkmak istediğine emin misin?',
      [
        { text: 'Vazgeç', style: 'cancel' },
        { text: 'Evet, çık', style: 'destructive', onPress: logout },
      ]
    );
  };

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Ayarlar</Text>
      </View>

      {/* Profil kartı */}
      <PastelCard style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileEmoji}>👤</Text>
        </View>
        <View>
          <Text style={styles.profileName}>{user?.displayName ?? 'Kullanıcı'}</Text>
          <Text style={styles.profileEmail}>{user?.email}</Text>
          {isPremium && (
            <View style={styles.premiumBadge}>
              <Text style={styles.premiumBadgeText}>✨ Premium Üye</Text>
            </View>
          )}
        </View>
      </PastelCard>

      {/* İstatistikler */}
      <PastelCard style={styles.statsCard} backgroundColor={COLORS.surfaceAlt}>
        <Text style={styles.sectionTitle}>İstatistiklerim</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{currentStreak}</Text>
            <Text style={styles.statLabel}>Günlük Seri</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{longestStreak}</Text>
            <Text style={styles.statLabel}>En Uzun Seri</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalActiveDays}</Text>
            <Text style={styles.statLabel}>Aktif Gün</Text>
          </View>
        </View>
      </PastelCard>

      {/* Bildirimler */}
      <PastelCard style={styles.section}>
        <Text style={styles.sectionTitle}>Bildirimler</Text>
        <SettingRow
          icon="notifications"
          label="Günlük Hatırlatıcı"
          value={notifSettings.dailyReminder}
          onToggle={(v) => updateSetting('dailyReminder', v)}
          color={COLORS.primary}
        />
        <SettingRow
          icon="trophy"
          label="Görev Hatırlatıcıları"
          value={notifSettings.questReminders}
          onToggle={(v) => updateSetting('questReminders', v)}
          color={COLORS.xpGold}
        />
        <SettingRow
          icon="flame"
          label="Seri Uyarıları"
          value={notifSettings.streakAlerts}
          onToggle={(v) => updateSetting('streakAlerts', v)}
          color={COLORS.streakOrange}
        />
        <SettingRow
          icon="leaf"
          label="Meditasyon Hatırlatıcısı"
          value={notifSettings.meditationReminders}
          onToggle={(v) => updateSetting('meditationReminders', v)}
          color={COLORS.successDark}
        />
      </PastelCard>

      {/* Premium */}
      {!isPremium && (
        <PastelCard style={styles.section}>
          <SettingRow
            icon="star"
            label="Premium'a Yükselt ✨"
            onPress={() => navigation.navigate('Premium')}
            color={COLORS.premiumPurple}
          />
        </PastelCard>
      )}

      {/* Hesap */}
      <PastelCard style={styles.section}>
        <Text style={styles.sectionTitle}>Hesap</Text>
        <SettingRow
          icon="log-out"
          label="Çıkış Yap"
          onPress={handleLogout}
          color={COLORS.error}
          isDestructive
        />
      </PastelCard>

      <Text style={styles.version}>LifeCore v1.0.0 — Seninle büyüyoruz 💜</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.md, paddingTop: SPACING.xl + 8, backgroundColor: COLORS.surfaceAlt },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: COLORS.primaryDark },

  profileCard: { margin: SPACING.md, flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  profileAvatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.primaryLight, justifyContent: 'center', alignItems: 'center' },
  profileEmoji: { fontSize: 28 },
  profileName: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.textPrimary },
  profileEmail: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  premiumBadge: { backgroundColor: COLORS.premiumPurple + '20', paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: BORDER_RADIUS.full, marginTop: 4, alignSelf: 'flex-start' },
  premiumBadgeText: { fontSize: FONT_SIZES.xs, color: COLORS.premiumPurple, fontWeight: '700' },

  statsCard: { margin: SPACING.md, marginTop: 0 },
  sectionTitle: { fontSize: FONT_SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: FONT_SIZES.xxl, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },
  statDivider: { width: 1, backgroundColor: COLORS.primaryLight },

  section: { marginHorizontal: SPACING.md, marginBottom: SPACING.sm },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, paddingVertical: SPACING.sm },
  settingIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  settingLabel: { flex: 1, fontSize: FONT_SIZES.md, color: COLORS.textPrimary },
  destructiveText: { color: COLORS.errorDark },
  settingRight: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted },

  version: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted, textAlign: 'center', padding: SPACING.lg },
});
