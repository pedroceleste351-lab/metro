import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const notificationService = {
  async requestPermissions(): Promise<boolean> {
    if (Platform.OS === 'web') {
      return true; // Skip permissions on web
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  },

  async scheduleTaskNotification(taskTitle: string, time: string): Promise<void> {
    if (Platform.OS === 'web') {
      return; // Skip notifications on web
    }

    try {
      const [hours, minutes] = time.split(':').map(Number);
      
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Meta+ Lembrete',
          body: `Hora de: ${taskTitle}`,
          sound: true,
        },
        trigger: {
          hour: hours,
          minute: minutes,
          repeats: true,
        },
      });
    } catch (error) {
      console.error('Error scheduling notification:', error);
    }
  },

  async scheduleWaterReminders(): Promise<void> {
    if (Platform.OS === 'web') {
      return; // Skip notifications on web
    }

    const waterTimes = ['08:00', '11:00', '14:00', '17:00', '20:00'];
    
    for (const time of waterTimes) {
      try {
        const [hours, minutes] = time.split(':').map(Number);
        
        await Notifications.scheduleNotificationAsync({
          content: {
            title: '💧 Hora de beber água!',
            body: 'Mantenha-se hidratado para ter mais energia',
            sound: true,
          },
          trigger: {
            hour: hours,
            minute: minutes,
            repeats: true,
          },
        });
      } catch (error) {
        console.error('Error scheduling water notification:', error);
      }
    }
  },

  async cancelAllNotifications(): Promise<void> {
    if (Platform.OS === 'web') {
      return; // Skip notifications on web
    }

    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error canceling notifications:', error);
    }
  }
};