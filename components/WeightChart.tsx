import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { WeightEntry } from '@/types';
import { TrendingDown, Target } from 'lucide-react-native';

interface WeightChartProps {
  entries: WeightEntry[];
  targetWeight: number;
}

export function WeightChart({ entries, targetWeight }: WeightChartProps) {
  const screenWidth = Dimensions.get('window').width;
  const chartWidth = screenWidth - 64;
  const chartHeight = 120;

  const currentWeight = entries.length > 0 ? entries[entries.length - 1].weight : 0;
  const startWeight = entries.length > 0 ? entries[0].weight : 0;
  const weightLoss = startWeight - currentWeight;
  const remainingWeight = currentWeight - targetWeight;

  const renderSimpleChart = () => {
    if (entries.length < 2) {
      return (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>
            Adicione pelo menos 2 registros para ver o gráfico
          </Text>
        </View>
      );
    }

    const maxWeight = Math.max(...entries.map(e => e.weight));
    const minWeight = Math.min(...entries.map(e => e.weight));
    const range = maxWeight - minWeight || 1;

    return (
      <View style={[styles.chartContainer, { width: chartWidth, height: chartHeight }]}>
        {entries.map((entry, index) => {
          if (index === 0) return null;
          
          const prevEntry = entries[index - 1];
          const x1 = ((index - 1) / (entries.length - 1)) * chartWidth;
          const x2 = (index / (entries.length - 1)) * chartWidth;
          const y1 = chartHeight - ((prevEntry.weight - minWeight) / range) * chartHeight;
          const y2 = chartHeight - ((entry.weight - minWeight) / range) * chartHeight;

          return (
            <View
              key={index}
              style={[
                styles.chartLine,
                {
                  left: x1,
                  top: y1,
                  width: Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)),
                  transform: [
                    { rotate: `${Math.atan2(y2 - y1, x2 - x1)}rad` }
                  ]
                }
              ]}
            />
          );
        })}
        
        {entries.map((entry, index) => {
          const x = (index / (entries.length - 1)) * chartWidth;
          const y = chartHeight - ((entry.weight - minWeight) / range) * chartHeight;
          
          return (
            <View
              key={`point-${index}`}
              style={[
                styles.chartPoint,
                { left: x - 4, top: y - 4 }
              ]}
            />
          );
        })}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TrendingDown size={24} color="#10B981" />
        <Text style={styles.title}>Evolução do Peso</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{currentWeight}kg</Text>
          <Text style={styles.statLabel}>Atual</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{targetWeight}kg</Text>
          <Text style={styles.statLabel}>Meta</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: '#10B981' }]}>
            -{weightLoss.toFixed(1)}kg
          </Text>
          <Text style={styles.statLabel}>Perdidos</Text>
        </View>
      </View>

      {renderSimpleChart()}

      <View style={styles.targetContainer}>
        <Target size={16} color="#F59E0B" />
        <Text style={styles.targetText}>
          Faltam {remainingWeight.toFixed(1)}kg para a meta
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  chartContainer: {
    position: 'relative',
    marginVertical: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  chartLine: {
    position: 'absolute',
    height: 2,
    backgroundColor: '#10B981',
  },
  chartPoint: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  noDataContainer: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  noDataText: {
    color: '#6B7280',
    fontSize: 14,
  },
  targetContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  targetText: {
    fontSize: 14,
    color: '#F59E0B',
    marginLeft: 4,
    fontWeight: '500',
  },
});