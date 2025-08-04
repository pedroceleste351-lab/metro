import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Droplets, Plus } from 'lucide-react-native';

interface WaterTrackerProps {
  waterCount: number;
  onAddWater: () => void;
}

export function WaterTracker({ waterCount, onAddWater }: WaterTrackerProps) {
  const maxWater = 5;
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Droplets size={24} color="#3B82F6" />
        <Text style={styles.title}>Hidratação</Text>
      </View>
      
      <View style={styles.waterContainer}>
        {Array.from({ length: maxWater }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.waterDrop,
              index < waterCount && styles.waterDropFilled
            ]}
          >
            <Droplets 
              size={20} 
              color={index < waterCount ? '#fff' : '#E5E7EB'} 
            />
          </View>
        ))}
      </View>
      
      <Text style={styles.counter}>
        {waterCount}/{maxWater} copos
      </Text>
      
      {waterCount < maxWater && (
        <TouchableOpacity style={styles.addButton} onPress={onAddWater}>
          <Plus size={20} color="#fff" />
          <Text style={styles.addButtonText}>Beber água</Text>
        </TouchableOpacity>
      )}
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
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  waterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  waterDrop: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  waterDropFilled: {
    backgroundColor: '#3B82F6',
  },
  counter: {
    textAlign: 'center',
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
});