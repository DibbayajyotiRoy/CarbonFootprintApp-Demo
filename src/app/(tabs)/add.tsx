import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function AddTabScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Emissions</Text>
      <Text style={styles.subtitle}>Choose how you want to add your carbon footprint data</Text>
      
      <View style={styles.options}>
        <TouchableOpacity
          style={styles.option}
          onPress={() => router.push('/add/travel')}
          activeOpacity={0.7}
        >
          <Text style={styles.optionTitle}>Add Travel</Text>
          <Text style={styles.optionDescription}>Log your daily commute or trips</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.option}
          onPress={() => router.push('/add/food')}
          activeOpacity={0.7}
        >
          <Text style={styles.optionTitle}>Add Food</Text>
          <Text style={styles.optionDescription}>Track your meals and groceries</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.option}
          onPress={() => router.push('/add/gas')}
          activeOpacity={0.7}
        >
          <Text style={styles.optionTitle}>Add LPG Gas</Text>
          <Text style={styles.optionDescription}>Track LPG cylinder consumption</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.option}
          onPress={() => router.push('/scan/bill')}
          activeOpacity={0.7}
        >
          <Text style={styles.optionTitle}>Scan Utility Bill</Text>
          <Text style={styles.optionDescription}>Extract energy usage from bills</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.option}
          onPress={() => router.push('/voice')}
          activeOpacity={0.7}
        >
          <Text style={styles.optionTitle}>Voice Input</Text>
          <Text style={styles.optionDescription}>Describe your activities</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9fafb',
  },
  title: {
    fontFamily: 'Inter-Regular',
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 32,
    letterSpacing: -0.5,
  },
  options: {
    gap: 16,
  },
  option: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  optionTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  optionDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    letterSpacing: -0.5,
  },
});