import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';
import { WeightChart } from '@/components/WeightChart';
import { useAppData } from '@/hooks/useAppData';
import { dateUtils } from '@/utils/dateUtils';
import { 
  Scale, 
  BookOpen, 
  Plus, 
  Calendar,
  TrendingUp 
} from 'lucide-react-native';

export default function StatsScreen() {
  const {
    weightEntries,
    readingEntries,
    settings,
    streak,
    addWeightEntry,
    addReadingEntry,
    todayProgress
  } = useAppData();

  const [weightInput, setWeightInput] = useState('');
  const [bookInput, setBookInput] = useState('');
  const [pagesInput, setPagesInput] = useState('');

  const handleAddWeight = () => {
    const weight = parseFloat(weightInput);
    if (isNaN(weight) || weight <= 0) {
      Alert.alert('Erro', 'Por favor, insira um peso válido');
      return;
    }
    
    addWeightEntry(weight);
    setWeightInput('');
    Alert.alert('Sucesso', 'Peso registrado com sucesso!');
  };

  const handleAddReading = () => {
    const pages = parseInt(pagesInput);
    if (!bookInput.trim() || isNaN(pages) || pages <= 0) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos corretamente');
      return;
    }
    
    addReadingEntry(bookInput.trim(), pages);
    setBookInput('');
    setPagesInput('');
    Alert.alert('Sucesso', 'Leitura registrada com sucesso!');
  };

  const totalPages = readingEntries.reduce((sum, entry) => sum + entry.pages, 0);
  const booksRead = new Set(readingEntries.map(entry => entry.book)).size;
  const completedDays = todayProgress?.totalProgress === 100 ? 1 : 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Estatísticas</Text>
          <Text style={styles.subtitle}>Acompanhe seu progresso</Text>
        </View>

        {/* Overview Cards */}
        <View style={styles.overviewContainer}>
          <View style={styles.overviewCard}>
            <Calendar size={24} color="#3B82F6" />
            <Text style={styles.overviewValue}>{streak}</Text>
            <Text style={styles.overviewLabel}>Dias seguidos</Text>
          </View>
          
          <View style={styles.overviewCard}>
            <BookOpen size={24} color="#10B981" />
            <Text style={styles.overviewValue}>{totalPages}</Text>
            <Text style={styles.overviewLabel}>Páginas lidas</Text>
          </View>
          
          <View style={styles.overviewCard}>
            <TrendingUp size={24} color="#F59E0B" />
            <Text style={styles.overviewValue}>{booksRead}</Text>
            <Text style={styles.overviewLabel}>Livros</Text>
          </View>
        </View>

        {/* Weight Chart */}
        <WeightChart 
          entries={weightEntries} 
          targetWeight={settings.targetWeight} 
        />

        {/* Add Weight */}
        <View style={styles.inputSection}>
          <View style={styles.inputHeader}>
            <Scale size={20} color="#3B82F6" />
            <Text style={styles.inputTitle}>Registrar Peso</Text>
          </View>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Ex: 85.5"
              value={weightInput}
              onChangeText={setWeightInput}
              keyboardType="numeric"
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAddWeight}>
              <Plus size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Add Reading */}
        <View style={styles.inputSection}>
          <View style={styles.inputHeader}>
            <BookOpen size={20} color="#10B981" />
            <Text style={styles.inputTitle}>Registrar Leitura</Text>
          </View>
          <View style={styles.inputColumn}>
            <TextInput
              style={styles.input}
              placeholder="Nome do livro"
              value={bookInput}
              onChangeText={setBookInput}
            />
            <View style={styles.inputRow}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Páginas lidas"
                value={pagesInput}
                onChangeText={setPagesInput}
                keyboardType="numeric"
              />
              <TouchableOpacity style={styles.addButton} onPress={handleAddReading}>
                <Plus size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Recent Reading */}
        {readingEntries.length > 0 && (
          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>Leituras Recentes</Text>
            {readingEntries.slice(-5).reverse().map((entry, index) => (
              <View key={index} style={styles.readingItem}>
                <View style={styles.readingInfo}>
                  <Text style={styles.readingBook}>{entry.book}</Text>
                  <Text style={styles.readingDate}>
                    {dateUtils.formatDate(entry.date)}
                  </Text>
                </View>
                <Text style={styles.readingPages}>{entry.pages} pág.</Text>
              </View>
            ))}
          </View>
        )}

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
  overviewContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  overviewCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 4,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  overviewValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 8,
  },
  overviewLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  inputSection: {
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
  inputHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  inputTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputColumn: {
    gap: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
  },
  addButton: {
    backgroundColor: '#3B82F6',
    padding: 12,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentSection: {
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  readingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  readingInfo: {
    flex: 1,
  },
  readingBook: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  readingDate: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  readingPages: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
  },
  bottomSpacing: {
    height: 20,
  },
});