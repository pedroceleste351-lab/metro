import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  Alert 
} from 'react-native';
import { TaskCard } from '@/components/TaskCard';
import { ProgressBar } from '@/components/ProgressBar';
import { WaterTracker } from '@/components/WaterTracker';
import { useAppData } from '@/hooks/useAppData';
import { dateUtils } from '@/utils/dateUtils';
import { notificationService } from '@/utils/notifications';
import { Calendar, Flame } from 'lucide-react-native';

export default function HomeScreen() {
  const {
    tasks,
    waterTasks,
    todayProgress,
    streak,
    loading,
    completeTask,
    completeWaterTask,
    settings
  } = useAppData();

  useEffect(() => {
    if (settings.notificationsEnabled) {
      setupNotifications();
    }
  }, [settings.notificationsEnabled]);

  const setupNotifications = async () => {
    const hasPermission = await notificationService.requestPermissions();
    if (hasPermission) {
      await notificationService.cancelAllNotifications();
      
      // Schedule task notifications
      for (const task of tasks) {
        await notificationService.scheduleTaskNotification(task.title, task.time);
      }
      
      // Schedule water reminders
      await notificationService.scheduleWaterReminders();
    }
  };

  const handleTaskComplete = (taskId: string) => {
    completeTask(taskId);
    
    // Show celebration if day is completed
    const newProgress = todayProgress?.totalProgress || 0;
    if (newProgress >= 95) { // Close to 100%
      Alert.alert(
        '🎉 Parabéns!',
        'Você completou sua rotina diária! Continue assim!',
        [{ text: 'Obrigado!', style: 'default' }]
      );
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const progress = todayProgress?.totalProgress || 0;
  const waterCount = todayProgress?.waterCount || 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Meta+</Text>
            <Text style={styles.date}>
              {dateUtils.getDayOfWeek()}, {dateUtils.formatDate(dateUtils.getTodayString())}
            </Text>
          </View>
          
          {streak > 0 && (
            <View style={styles.streakContainer}>
              <Flame size={20} color="#F59E0B" />
              <Text style={styles.streakText}>{streak} dias</Text>
            </View>
          )}
        </View>

        {/* Progress Section */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Calendar size={20} color="#3B82F6" />
            <Text style={styles.progressTitle}>Progresso do Dia</Text>
          </View>
          <ProgressBar progress={progress} />
          {progress === 100 && (
            <Text style={styles.completedText}>
              🎉 Dia completo! Parabéns!
            </Text>
          )}
        </View>

        {/* Water Tracker */}
        <WaterTracker 
          waterCount={waterCount}
          onAddWater={completeWaterTask}
        />

        {/* Tasks List */}
        <View style={styles.tasksSection}>
          <Text style={styles.sectionTitle}>Rotina de Hoje</Text>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={() => handleTaskComplete(task.id)}
            />
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
  },
  date: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  streakText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F59E0B',
    marginLeft: 4,
  },
  progressSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  completedText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
    marginTop: 8,
  },
  tasksSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginHorizontal: 16,
    marginBottom: 8,
  },
  bottomSpacing: {
    height: 20,
  },
});