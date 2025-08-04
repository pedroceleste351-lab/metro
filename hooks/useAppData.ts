import { useState, useEffect } from 'react';
import { Task, DayProgress, WeightEntry, ReadingEntry, AppSettings } from '@/types';
import { storage } from '@/utils/storage';
import { DEFAULT_ROUTINE, WATER_REMINDERS, WEEKEND_ROUTINE } from '@/constants/defaultRoutine';
import { dateUtils } from '@/utils/dateUtils';

export function useAppData() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [waterTasks, setWaterTasks] = useState<Task[]>([]);
  const [todayProgress, setTodayProgress] = useState<DayProgress | null>(null);
  const [weightEntries, setWeightEntries] = useState<WeightEntry[]>([]);
  const [readingEntries, setReadingEntries] = useState<ReadingEntry[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    notificationsEnabled: true,
    targetWeight: 80,
    currentWeight: 98,
    weekendMode: false
  });
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load settings first
      const savedSettings = await storage.getSettings();
      setSettings(savedSettings);

      // Load today's progress
      const progress = await storage.getTodayProgress();
      setTodayProgress(progress);

      // Load tasks based on weekend mode or current day
      const isWeekend = dateUtils.isWeekend();
      const routineTasks = isWeekend ? WEEKEND_ROUTINE : DEFAULT_ROUTINE;
      
      // Apply completed status from today's progress
      const tasksWithProgress = routineTasks.map(task => ({
        ...task,
        completed: progress?.completedTasks.includes(task.id) || false
      }));

      const waterTasksWithProgress = WATER_REMINDERS.map((task, index) => ({
        ...task,
        completed: (progress?.waterCount || 0) > index
      }));

      setTasks(tasksWithProgress);
      setWaterTasks(waterTasksWithProgress);

      // Load other data
      const weights = await storage.getWeightEntries();
      const readings = await storage.getReadingEntries();
      const currentStreak = await storage.getStreak();

      setWeightEntries(weights);
      setReadingEntries(readings);
      setStreak(currentStreak);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const completeTask = async (taskId: string) => {
    try {
      const today = dateUtils.getTodayString();
      let currentProgress = todayProgress || {
        date: today,
        completedTasks: [],
        waterCount: 0,
        totalProgress: 0
      };

      // Update task completion
      if (!currentProgress.completedTasks.includes(taskId)) {
        currentProgress.completedTasks.push(taskId);
      }

      // Calculate progress
      const totalTasks = tasks.length + waterTasks.length;
      const completedCount = currentProgress.completedTasks.length + currentProgress.waterCount;
      currentProgress.totalProgress = Math.round((completedCount / totalTasks) * 100);

      // Save progress
      await storage.saveDayProgress(currentProgress);
      setTodayProgress(currentProgress);

      // Update local state
      setTasks(prev => prev.map(task => 
        task.id === taskId ? { ...task, completed: true } : task
      ));

      // Update streak if day is completed
      if (currentProgress.totalProgress === 100) {
        const newStreak = await storage.updateStreak();
        setStreak(newStreak);
      }
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  const completeWaterTask = async () => {
    try {
      const today = dateUtils.getTodayString();
      let currentProgress = todayProgress || {
        date: today,
        completedTasks: [],
        waterCount: 0,
        totalProgress: 0
      };

      if (currentProgress.waterCount < 5) {
        currentProgress.waterCount++;
      }

      // Calculate progress
      const totalTasks = tasks.length + waterTasks.length;
      const completedCount = currentProgress.completedTasks.length + currentProgress.waterCount;
      currentProgress.totalProgress = Math.round((completedCount / totalTasks) * 100);

      // Save progress
      await storage.saveDayProgress(currentProgress);
      setTodayProgress(currentProgress);

      // Update local state
      setWaterTasks(prev => prev.map((task, index) => ({
        ...task,
        completed: index < currentProgress.waterCount
      })));

      // Update streak if day is completed
      if (currentProgress.totalProgress === 100) {
        const newStreak = await storage.updateStreak();
        setStreak(newStreak);
      }
    } catch (error) {
      console.error('Error completing water task:', error);
    }
  };

  const addWeightEntry = async (weight: number) => {
    try {
      const entry: WeightEntry = {
        date: dateUtils.getTodayString(),
        weight
      };
      await storage.saveWeightEntry(entry);
      const updated = await storage.getWeightEntries();
      setWeightEntries(updated);
    } catch (error) {
      console.error('Error adding weight entry:', error);
    }
  };

  const addReadingEntry = async (book: string, pages: number) => {
    try {
      const entry: ReadingEntry = {
        date: dateUtils.getTodayString(),
        book,
        pages
      };
      await storage.saveReadingEntry(entry);
      const updated = await storage.getReadingEntries();
      setReadingEntries(updated);
    } catch (error) {
      console.error('Error adding reading entry:', error);
    }
  };

  const updateSettings = async (newSettings: AppSettings) => {
    try {
      await storage.saveSettings(newSettings);
      setSettings(newSettings);
    } catch (error) {
      console.error('Error updating settings:', error);
    }
  };

  return {
    tasks,
    waterTasks,
    todayProgress,
    weightEntries,
    readingEntries,
    settings,
    streak,
    loading,
    completeTask,
    completeWaterTask,
    addWeightEntry,
    addReadingEntry,
    updateSettings,
    refreshData: loadData
  };
}