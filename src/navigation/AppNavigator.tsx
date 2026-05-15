// Ana navigasyon — giriş durumuna göre Auth veya Main'i gösterir

import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuthStore } from '../store/useAuthStore';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import { useCharacterStore } from '../store/useCharacterStore';
import { View, ActivityIndicator } from 'react-native';
import { COLORS } from '../constants/themeColors';

export default function AppNavigator() {
  const { isLoggedIn, isLoading, loadUser } = useAuthStore();
  const loadCharacter = useCharacterStore((s) => s.loadCharacter);

  useEffect(() => {
    loadUser();
    loadCharacter();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isLoggedIn ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
