export interface Task {
  id: string;
  title: string;
  time: string;
  icon: string;
  completed: boolean;
  category: 'routine' | 'water';
}

export interface DayProgress {
  date: string;
  completedTasks: string[];
  waterCount: number;
  totalProgress: number;
}

export interface WeightEntry {
  date: string;
  weight: number;
}

export interface ReadingEntry {
  date: string;
  book: string;
  pages: number;
}

export interface AppSettings {
  notificationsEnabled: boolean;
  targetWeight: number;
  currentWeight: number;
  weekendMode: boolean;
}