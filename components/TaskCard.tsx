import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '@/types';
import { 
  Sun, 
  Dumbbell, 
  GraduationCap, 
  Briefcase, 
  Book, 
  Moon, 
  Droplets,
  Footprints,
  Calendar,
  Check
} from 'lucide-react-native';

interface TaskCardProps {
  task: Task;
  onComplete: () => void;
}

const iconMap = {
  sun: Sun,
  dumbbell: Dumbbell,
  'graduation-cap': GraduationCap,
  briefcase: Briefcase,
  book: Book,
  moon: Moon,
  droplets: Droplets,
  footprints: Footprints,
  calendar: Calendar,
};

export function TaskCard({ task, onComplete }: TaskCardProps) {
  const IconComponent = iconMap[task.icon as keyof typeof iconMap] || Sun;

  return (
    <TouchableOpacity
      style={[styles.card, task.completed && styles.completedCard]}
      onPress={onComplete}
      disabled={task.completed}
    >
      <View style={styles.iconContainer}>
        <IconComponent 
          size={32} 
          color={task.completed ? '#10B981' : '#3B82F6'} 
        />
        {task.completed && (
          <View style={styles.checkIcon}>
            <Check size={16} color="#fff" />
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.title, task.completed && styles.completedTitle]}>
          {task.title}
        </Text>
        <Text style={[styles.time, task.completed && styles.completedTime]}>
          {task.time}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  completedCard: {
    backgroundColor: '#F0FDF4',
    opacity: 0.8,
  },
  iconContainer: {
    position: 'relative',
    marginRight: 16,
  },
  checkIcon: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#10B981',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  completedTitle: {
    color: '#6B7280',
    textDecorationLine: 'line-through',
  },
  time: {
    fontSize: 14,
    color: '#6B7280',
  },
  completedTime: {
    color: '#9CA3AF',
  },
});