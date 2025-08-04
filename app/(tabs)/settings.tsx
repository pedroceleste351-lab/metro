import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  Switch,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';
import { useAppData } from '@/hooks/useAppData';
import { 
  Bell, 
  Target, 
  Calendar,
  Save,
  Info
} from 'lucide-react-native';

export default function SettingsScreen() {
  const { settings, updateSettings } = useAppData();
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(settings.notificationsEnabled);
  const [targetWeight, setTargetWeight] = useState(settings.targetWeight.toString());
  const [currentWeight, setCurrentWeight] = useState(settings.currentWeight.toString());
  const [weekendMode, setWeekendMode] = useState(settings.weekendMode);

  const handleSaveSettings = () => {
    const target = parseFloat(targetWeight);
    const current = parseFloat(currentWeight);
    
    if (isNaN(target) || isNaN(current) || target <= 0 || current <= 0) {
      Alert.alert('Erro', 'Por favor, insira valores válidos para os pesos');
      return;
    }

    updateSettings({
      notificationsEnabled,
      targetWeight: target,
      currentWeight: current,
      weekendMode
    });

    Alert.alert('Sucesso', 'Configurações salvas com sucesso!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Configurações</Text>
          <Text style={styles.subtitle}>Personalize seu Meta+</Text>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Bell size={20} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Notificações</Text>
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Lembretes de tarefas</Text>
              <Text style={styles.settingDescription}>
                Receba notificações nos horários das suas tarefas
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#E5E7EB', true: '#93C5FD' }}
              thumbColor={notificationsEnabled ? '#3B82F6' : '#9CA3AF'}
            />
          </View>
        </View>

        {/* Weight Goals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Target size={20} color="#10B981" />
            <Text style={styles.sectionTitle}>Metas de Peso</Text>
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Peso atual (kg)</Text>
            <TextInput
              style={styles.input}
              value={currentWeight}
              onChangeText={setCurrentWeight}
              keyboardType="numeric"
              placeholder="Ex: 85.5"
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Peso meta (kg)</Text>
            <TextInput
              style={styles.input}
              value={targetWeight}
              onChangeText={setTargetWeight}
              keyboardType="numeric"
              placeholder="Ex: 80.0"
            />
          </View>
        </View>

        {/* Weekend Mode */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Calendar size={20} color="#F59E0B" />
            <Text style={styles.sectionTitle}>Modo Fim de Semana</Text>
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Rotina de fim de semana</Text>
              <Text style={styles.settingDescription}>
                Ativa rotina mais leve aos sábados e domingos
              </Text>
            </View>
            <Switch
              value={weekendMode}
              onValueChange={setWeekendMode}
              trackColor={{ false: '#E5E7EB', true: '#FDE68A' }}
              thumbColor={weekendMode ? '#F59E0B' : '#9CA3AF'}
            />
          </View>
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Info size={20} color="#6B7280" />
            <Text style={styles.sectionTitle}>Sobre o App</Text>
          </View>
          
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              Meta+ v1.0.0
            </Text>
            <Text style={styles.infoDescription}>
              Organizador de rotina e metas pessoais para ajudar você a manter 
              consistência e alcançar seus objetivos.
            </Text>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveSettings}>
          <Save size={20} color="#fff" />
          <Text style={styles.saveButtonText}>Salvar Configurações</Text>
        </TouchableOpacity>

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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  settingDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
  },
  infoContainer: {
    alignItems: 'center',
  },
  infoText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  infoDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 16,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  bottomSpacing: {
    height: 20,
  },
});