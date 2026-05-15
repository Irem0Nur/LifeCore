// Bildirim yönetimi hook'u — @notifee/react-native tabanlı

import notifee, {
  AndroidImportance,
  TimestampTrigger,
  TriggerType,
  RepeatFrequency,
  AuthorizationStatus,
} from '@notifee/react-native';
import { Platform } from 'react-native';

const CHANNEL_ID = 'lifecore_main';

async function ensureChannel() {
  if (Platform.OS === 'android') {
    await notifee.createChannel({
      id: CHANNEL_ID,
      name: 'LifeCore Bildirimleri',
      importance: AndroidImportance.DEFAULT,
      vibration: true,
      vibrationPattern: [0, 250, 250, 250],
    });
  }
}

export function useNotifications() {
  const requestPermissions = async (): Promise<boolean> => {
    await ensureChannel();
    const settings = await notifee.requestPermission();
    return settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED;
  };

  const scheduleDailyReminder = async (hour: number, minute: number) => {
    await ensureChannel();

    // Önceki günlük hatırlatıcıyı iptal et
    const pending = await notifee.getTriggerNotifications();
    for (const n of pending) {
      if (n.notification.data?.type === 'daily_reminder') {
        await notifee.cancelTriggerNotification(n.notification.id!);
      }
    }

    const now = new Date();
    const trigger = new Date(now);
    trigger.setHours(hour, minute, 0, 0);
    if (trigger.getTime() <= now.getTime()) {
      trigger.setDate(trigger.getDate() + 1);
    }

    const triggerConfig: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: trigger.getTime(),
      repeatFrequency: RepeatFrequency.DAILY,
    };

    await notifee.createTriggerNotification(
      {
        id: 'daily_reminder',
        title: 'LifeCore seni bekliyor 💜',
        body: 'Karakterin bugün seninle vakit geçirmek istiyor!',
        android: { channelId: CHANNEL_ID, pressAction: { id: 'default' } },
        ios: { sound: 'default' },
        data: { type: 'daily_reminder' },
      },
      triggerConfig,
    );
  };

  const sendQuestCompletionNotification = async (questTitle: string) => {
    await ensureChannel();
    await notifee.displayNotification({
      title: '🎉 Görev Tamamlandı!',
      body: `"${questTitle}" görevini bitirdin! Karakterin çok mutlu!`,
      android: { channelId: CHANNEL_ID, pressAction: { id: 'default' } },
      ios: { sound: 'default' },
    });
  };

  const sendStreakNotification = async (streak: number) => {
    await ensureChannel();
    await notifee.displayNotification({
      title: `🔥 ${streak} Günlük Seri!`,
      body: 'Harika gidiyorsun! Devam et!',
      android: { channelId: CHANNEL_ID, pressAction: { id: 'default' } },
      ios: { sound: 'default' },
    });
  };

  return {
    requestPermissions,
    scheduleDailyReminder,
    sendQuestCompletionNotification,
    sendStreakNotification,
  };
}
