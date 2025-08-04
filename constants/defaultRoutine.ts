import { Task } from '@/types';

export const DEFAULT_ROUTINE: Task[] = [
  {
    id: 'wake-up',
    title: 'Acordar',
    time: '04:30',
    icon: 'sun',
    completed: false,
    category: 'routine'
  },
  {
    id: 'gym',
    title: 'Academia',
    time: '07:00',
    icon: 'dumbbell',
    completed: false,
    category: 'routine'
  },
  {
    id: 'college',
    title: 'Faculdade',
    time: '08:30',
    icon: 'graduation-cap',
    completed: false,
    category: 'routine'
  },
  {
    id: 'work',
    title: 'Criatório e afazeres',
    time: '14:30',
    icon: 'briefcase',
    completed: false,
    category: 'routine'
  },
  {
    id: 'reading',
    title: 'Leitura (30 min)',
    time: '16:00',
    icon: 'book',
    completed: false,
    category: 'routine'
  },
  {
    id: 'sleep',
    title: 'Dormir',
    time: '21:00',
    icon: 'moon',
    completed: false,
    category: 'routine'
  }
];

export const WATER_REMINDERS: Task[] = [
  {
    id: 'water-1',
    title: 'Beber água',
    time: '08:00',
    icon: 'droplets',
    completed: false,
    category: 'water'
  },
  {
    id: 'water-2',
    title: 'Beber água',
    time: '11:00',
    icon: 'droplets',
    completed: false,
    category: 'water'
  },
  {
    id: 'water-3',
    title: 'Beber água',
    time: '14:00',
    icon: 'droplets',
    completed: false,
    category: 'water'
  },
  {
    id: 'water-4',
    title: 'Beber água',
    time: '17:00',
    icon: 'droplets',
    completed: false,
    category: 'water'
  },
  {
    id: 'water-5',
    title: 'Beber água',
    time: '20:00',
    icon: 'droplets',
    completed: false,
    category: 'water'
  }
];

export const WEEKEND_ROUTINE: Task[] = [
  {
    id: 'wake-up-weekend',
    title: 'Acordar',
    time: '07:00',
    icon: 'sun',
    completed: false,
    category: 'routine'
  },
  {
    id: 'walk',
    title: 'Caminhada',
    time: '08:00',
    icon: 'footprints',
    completed: false,
    category: 'routine'
  },
  {
    id: 'planning',
    title: 'Planejamento da semana',
    time: '10:00',
    icon: 'calendar',
    completed: false,
    category: 'routine'
  },
  {
    id: 'reading-weekend',
    title: 'Leitura (1 hora)',
    time: '15:00',
    icon: 'book',
    completed: false,
    category: 'routine'
  },
  {
    id: 'sleep-weekend',
    title: 'Dormir',
    time: '22:00',
    icon: 'moon',
    completed: false,
    category: 'routine'
  }
];