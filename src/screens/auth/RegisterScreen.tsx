// Kayıt Ekranı — karakter seçimi de burada başlar

import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView, Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import { useAuthStore } from '../../store/useAuthStore';
import CozyButton from '../../components/shared/CozyButton';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, GRADIENTS } from '../../constants/themeColors';

type Props = { navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'> };

export default function RegisterScreen({ navigation }: Props) {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);

  const handleRegister = async () => {
    if (!displayName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Uyarı', 'Tüm alanlar gerekli.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Uyarı', 'Şifre en az 6 karakter olmalı.');
      return;
    }
    setLoading(true);
    const success = await register(email.trim().toLowerCase(), password, displayName.trim());
    setLoading(false);
    if (!success) {
      Alert.alert('Hata', 'Kayıt oluşturulamadı, tekrar deneyin.');
    }
  };

  return (
    <LinearGradient colors={GRADIENTS.character as any} style={styles.gradient}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          <Text style={styles.emoji}>✨</Text>
          <Text style={styles.title}>Yeni Başlangıç</Text>
          <Text style={styles.subtitle}>Karakterin seni bekliyor, ona isim ver! 🌟</Text>

          <View style={styles.form}>
            <Text style={styles.label}>İsmin</Text>
            <TextInput
              style={styles.input}
              placeholder="Adın veya takma adın"
              value={displayName}
              onChangeText={setDisplayName}
              placeholderTextColor={COLORS.textMuted}
            />

            <Text style={styles.label}>E-posta</Text>
            <TextInput
              style={styles.input}
              placeholder="ornek@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={COLORS.textMuted}
            />

            <Text style={styles.label}>Şifre</Text>
            <TextInput
              style={styles.input}
              placeholder="En az 6 karakter"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor={COLORS.textMuted}
            />

            <CozyButton title="Hesap Oluştur" onPress={handleRegister} loading={loading} fullWidth style={styles.btn} />

            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.switchText}>
                Zaten hesabın var mı? <Text style={styles.switchLink}>Giriş Yap</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: SPACING.xl },
  emoji: { fontSize: 56, textAlign: 'center', marginBottom: SPACING.sm },
  title: { fontSize: FONT_SIZES.xxxl, fontWeight: '800', color: COLORS.primaryDark, textAlign: 'center' },
  subtitle: { fontSize: FONT_SIZES.md, color: COLORS.textSecondary, textAlign: 'center', marginBottom: SPACING.xl },
  form: { gap: SPACING.sm },
  label: { fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.textPrimary },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    borderWidth: 1.5,
    borderColor: COLORS.primaryLight,
  },
  btn: { marginTop: SPACING.sm },
  switchText: { textAlign: 'center', color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, marginTop: SPACING.sm },
  switchLink: { color: COLORS.primary, fontWeight: '700' },
});
