// Ana sekme navigasyonu + stack ekranları

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../constants/themeColors';

// Tab ekranları
import HomeScreen from '../screens/home/HomeScreen';
import CharacterScreen from '../screens/character/CharacterScreen';
import MeditationScreen from '../screens/meditation/MeditationScreen';
import DailyQuestScreen from '../screens/quests/DailyQuestScreen';
import AppSettingsScreen from '../screens/settings/AppSettingsScreen';

// Stack ekranları (tab'ların üstünde açılan)
import MoodTrackerScreen from '../screens/mood/MoodTrackerScreen';
import PrivateDiaryScreen from '../screens/diary/PrivateDiaryScreen';
import SleepTrackerScreen from '../screens/sleep/SleepTrackerScreen';
import MenstrualCalendarScreen from '../screens/menstrual/MenstrualCalendarScreen';
import BreathingExerciseScreen from '../screens/breathing/BreathingExerciseScreen';
import FaceYogaScreen from '../screens/faceyoga/FaceYogaScreen';
import CalorieCounterScreen from '../screens/calorie/CalorieCounterScreen';
import PersonalCareBlogScreen from '../screens/blog/PersonalCareBlogScreen';
import PremiumUpgradeScreen from '../screens/premium/PremiumUpgradeScreen';
import CharacterRoomScreen from '../screens/character/CharacterRoomScreen';

export type MainStackParamList = {
  Tabs: undefined;
  MoodTracker: undefined;
  Diary: undefined;
  Sleep: undefined;
  MenstrualCalendar: undefined;
  Breathing: undefined;
  FaceYoga: undefined;
  Calorie: undefined;
  Blog: undefined;
  Premium: undefined;
  CharacterRoom: undefined;
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<MainStackParamList>();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.tabActive,
        tabBarInactiveTintColor: COLORS.tabInactive,
        tabBarStyle: {
          backgroundColor: COLORS.tabBackground,
          borderTopColor: COLORS.primaryLight,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 4,
          height: 62,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ focused, color, size }) => {
          const icons: Record<string, { active: string; inactive: string }> = {
            Home:      { active: 'home',       inactive: 'home-outline' },
            Character: { active: 'sparkles',   inactive: 'sparkles-outline' },
            Meditation:{ active: 'leaf',        inactive: 'leaf-outline' },
            Quests:    { active: 'trophy',      inactive: 'trophy-outline' },
            Settings:  { active: 'settings',   inactive: 'settings-outline' },
          };
          const iconSet = icons[route.name] ?? { active: 'ellipse', inactive: 'ellipse-outline' };
          return (
            <Ionicons
              name={(focused ? iconSet.active : iconSet.inactive) as any}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home"       component={HomeScreen}       options={{ tabBarLabel: 'Ana Sayfa' }} />
      <Tab.Screen name="Character"  component={CharacterScreen}  options={{ tabBarLabel: 'Karakterim' }} />
      <Tab.Screen name="Meditation" component={MeditationScreen} options={{ tabBarLabel: 'Meditasyon' }} />
      <Tab.Screen name="Quests"     component={DailyQuestScreen} options={{ tabBarLabel: 'Görevler' }} />
      <Tab.Screen name="Settings"   component={AppSettingsScreen}options={{ tabBarLabel: 'Ayarlar' }} />
    </Tab.Navigator>
  );
}

export default function MainTabNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs"              component={TabNavigator} />
      <Stack.Screen name="MoodTracker"       component={MoodTrackerScreen} />
      <Stack.Screen name="Diary"             component={PrivateDiaryScreen} />
      <Stack.Screen name="Sleep"             component={SleepTrackerScreen} />
      <Stack.Screen name="MenstrualCalendar" component={MenstrualCalendarScreen} />
      <Stack.Screen name="Breathing"         component={BreathingExerciseScreen} />
      <Stack.Screen name="FaceYoga"          component={FaceYogaScreen} />
      <Stack.Screen name="Calorie"           component={CalorieCounterScreen} />
      <Stack.Screen name="Blog"              component={PersonalCareBlogScreen} />
      <Stack.Screen name="Premium"           component={PremiumUpgradeScreen} />
      <Stack.Screen name="CharacterRoom"     component={CharacterRoomScreen} />
    </Stack.Navigator>
  );
}
