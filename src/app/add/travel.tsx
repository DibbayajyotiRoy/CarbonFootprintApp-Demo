import React, { useState, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Card, Button, Input } from '@/components/common';
import { useAppData } from '@/hooks/useAppData';

export default function AddTravelScreen() {
  const [distance, setDistance] = useState('');
  const [vehicleType, setVehicleType] = useState<'car' | 'bus' | 'train' | 'bike' | 'walking'>('car');
  const [isLoading, setIsLoading] = useState(false);
  const { addTravelEmission } = useAppData();
  const isFirstLoad = useRef(true);

  useFocusEffect(
    useCallback(() => {
      // Only reset on first load
      if (isFirstLoad.current) {
        isFirstLoad.current = false;
        setDistance('');
        setVehicleType('car');
      }
    }, [])
  );

  const handleAddTravel = async () => {
    if (!distance || parseFloat(distance) <= 0) {
      Alert.alert('Error', 'Please enter a valid distance');
      return;
    }

    setIsLoading(true);
    try {
      await addTravelEmission(parseFloat(distance), vehicleType);
      Alert.alert('Success', 'Travel emission added successfully!');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to add travel emission');
    } finally {
      setIsLoading(false);
    }
  };

  const vehicleOptions = [
    { value: 'car', label: 'Car', icon: '🚗' },
    { value: 'bus', label: 'Bus', icon: '🚌' },
    { value: 'train', label: 'Train', icon: '🚆' },
    { value: 'bike', label: 'Bicycle', icon: '🚴' },
    { value: 'walking', label: 'Walking', icon: '🚶' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Add Travel Emission</Text>
          <Text style={styles.subtitle}>
            Track your travel carbon footprint
          </Text>

          <Card style={styles.form}>
            <Input
              label="Distance (km)"
              value={distance}
              onChangeText={setDistance}
              placeholder="Enter distance traveled"
              keyboardType="numeric"
            />

            <Text style={styles.vehicleLabel}>Vehicle Type</Text>
            <View style={styles.vehicleOptions}>
              {vehicleOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.vehicleOption,
                    vehicleType === option.value ? styles.vehicleOptionSelected : styles.vehicleOptionDefault
                  ]}
                  onPress={() => setVehicleType(option.value as any)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.vehicleOptionText,
                    vehicleType === option.value ? styles.vehicleOptionTextSelected : styles.vehicleOptionTextDefault
                  ]}>
                    {option.icon} {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Card>

          <View style={styles.infoSection}>
            <Card>
              <Text style={styles.infoTitle}>Emission Factors</Text>
              <Text style={styles.infoText}>
                Car: 0.21 kg CO₂/km{'\n'}
                Bus: 0.089 kg CO₂/km{'\n'}
                Train: 0.041 kg CO₂/km{'\n'}
                Bike & Walking: 0 kg CO₂/km
              </Text>
            </Card>
          </View>

          <Button
            title="Add Travel Emission"
            onPress={handleAddTravel}
            loading={isLoading}
            disabled={!distance || parseFloat(distance) <= 0}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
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
  form: {
    marginBottom: 24,
  },
  vehicleLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  vehicleOptions: {
    gap: 12,
  },
  vehicleOption: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    minHeight: 48,
  },
  vehicleOptionSelected: {
    backgroundColor: '#10b981',
  },
  vehicleOptionDefault: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#10b981',
  },
  vehicleOptionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
  vehicleOptionTextSelected: {
    color: '#ffffff',
  },
  vehicleOptionTextDefault: {
    color: '#10b981',
  },
  infoSection: {
    marginBottom: 24,
  },
  infoTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  infoText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    letterSpacing: -0.5,
  },
});