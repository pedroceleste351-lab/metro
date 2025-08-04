import AsyncStorage from '@react-native-async-storage/async-storage';
import { DayProgress, WeightEntry, ReadingEntry, AppSettings } from '@/types';

const STORAGE_KEYS = {
  DAILY_PROGRESS: 'daily_progress',
  WEIGHT_ENTRIES: 'weight_entries',
  READING_ENTRIES: 'reading_entries',
  APP_SETTINGS: 'app_settings',
  STREAK_COUNT: 'streak_count'
};

export const storage = {
  // Daily Progress
  async saveDayProgress(progress: DayProgress): Promise<void> {
    try {
      const existing = await this.getAllDayProgress();
      const updated = existing.filter(p => p.date !== progress.date);
      updated.push(progress);
      await AsyncStorage.setItem(STORAGE_KEYS.DAILY_PROGRESS, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving day progress:', error);
    }
  },

  async getAllDayProgress(): Promise<DayProgress[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.DAILY_PROGRESS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting day progress:', error);
      return [];
    }
  },

  async getTodayProgress(): Promise<DayProgress | null> {
    try {
      const today = new Date().toISOString().split('T')[0];
      const allProgress = await this.getAllDayProgress();
      return allProgress.find(p => p.date === today) || null;
    } catch (error) {
      console.error('Error getting today progress:', error);
      return null;
    }
  },

  // Weight Tracking
  async saveWeightEntry(entry: WeightEntry): Promise<void> {
    try {
      const existing = await this.getWeightEntries();
      const updated = existing.filter(e => e.date !== entry.date);
      updated.push(entry);
      updated.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      await AsyncStorage.setItem(STORAGE_KEYS.WEIGHT_ENTRIES, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving weight entry:', error);
    }
  },

  async getWeightEntries(): Promise<WeightEntry[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.WEIGHT_ENTRIES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting weight entries:', error);
      return [];
    }
  },

  // Reading Tracking
  async saveReadingEntry(entry: ReadingEntry): Promise<void> {
    try {
      const existing = await this.getReadingEntries();
      existing.push(entry);
      await AsyncStorage.setItem(STORAGE_KEYS.READING_ENTRIES, JSON.stringify(existing));
    } catch (error) {
      console.error('Error saving reading entry:', error);
    }
  },

  async getReadingEntries(): Promise<ReadingEntry[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.READING_ENTRIES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting reading entries:', error);
      return [];
    }
  },

  // App Settings
  async saveSettings(settings: AppSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.APP_SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  },

  async getSettings(): Promise<AppSettings> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.APP_SETTINGS);
      return data ? JSON.parse(data) : {
        notificationsEnabled: true,
        targetWeight: 80,
        currentWeight: 98,
        weekendMode: false
      };
    } catch (error) {
      console.error('Error getting settings:', error);
      return {
        notificationsEnabled: true,
        targetWeight: 80,
        currentWeight: 98,
        weekendMode: false
      };
    }
  },

  // Streak Counter
  async updateStreak(): Promise<number> {
    try {
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      
      const todayProgress = await this.getTodayProgress();
      const allProgress = await this.getAllDayProgress();
      
      let currentStreak = 0;
      
      if (todayProgress && todayProgress.totalProgress === 100) {
        // Check consecutive days backwards
        const sortedProgress = allProgress
          .filter(p => p.totalProgress === 100)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        
        for (let i = 0; i < sortedProgress.length; i++) {
          const expectedDate = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
          if (sortedProgress[i]?.date === expectedDate) {
            currentStreak++;
          } else {
            break;
          }
        }
      }
      
      await AsyncStorage.setItem(STORAGE_KEYS.STREAK_COUNT, currentStreak.toString());
      return currentStreak;
    } catch (error) {
      console.error('Error updating streak:', error);
      return 0;
    }
  },

  async getStreak(): Promise<number> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.STREAK_COUNT);
      return data ? parseInt(data) : 0;
    } catch (error) {
      console.error('Error getting streak:', error);
      return 0;
    }
  }
};