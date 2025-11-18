import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { EmissionCard, QuickAction } from '@/components/common';
import { useAppData } from '@/hooks/useAppData';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen() {
  const { todayEmission, user, isLoading } = useAppData();
  const router = useRouter();

  if (isLoading || !todayEmission) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  const emissionCards = [
    {
      title: 'Travel',
      value: todayEmission.travelEmission,
      unit: 'kg CO₂',
      icon: 'car-outline' as keyof typeof Ionicons.glyphMap,
      color: '#3b82f6',
    },
    {
      title: 'Food',
      value: todayEmission.foodEmission,
      unit: 'kg CO₂',
      icon: 'restaurant-outline' as keyof typeof Ionicons.glyphMap,
      color: '#f59e0b',
    },
    {
      title: 'Energy',
      value: todayEmission.energyEmission,
      unit: 'kg CO₂',
      icon: 'flashlight-outline' as keyof typeof Ionicons.glyphMap,
      color: '#8b5cf6',
    },
  ];

  const quickActions = [
    {
      icon: 'camera-outline' as keyof typeof Ionicons.glyphMap,
      title: 'Scan Bill',
      onPress: () => router.push('/scan/bill'),
      color: '#10b981',
    },
    {
      icon: 'mic-outline' as keyof typeof Ionicons.glyphMap,
      title: 'Voice Input',
      onPress: () => router.push('/voice'),
      color: '#06b6d4',
    },
    {
      icon: 'map-outline' as keyof typeof Ionicons.glyphMap,
      title: 'Add Travel',
      onPress: () => router.push('/add/travel'),
      color: '#3b82f6',
    },
    {
      icon: 'fast-food-outline' as keyof typeof Ionicons.glyphMap,
      title: 'Add Food',
      onPress: () => router.push('/add/food'),
      color: '#f59e0b',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>
            Hi, {user?.name || 'User'}! 👋
          </Text>
          <Text style={styles.date}>
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Today's Total</Text>
          <Text style={styles.totalValue}>
            {todayEmission.totalEmission.toFixed(2)} kg CO₂
          </Text>
          <Text style={styles.totalDescription}>
            Your carbon footprint for today
          </Text>
        </View>

        <View style={styles.emissionSection}>
          <Text style={styles.sectionTitle}>Emissions by Category</Text>
          <View style={styles.emissionCards}>
            {emissionCards.map((card) => (
              <EmissionCard key={card.title} {...card} />
            ))}
          </View>
        </View>

        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            {quickActions.map((action, index) => (
              <QuickAction key={index} {...action} />
            ))}
          </View>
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
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontFamily: 'Inter-Regular',
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
    letterSpacing: -1,
  },
  date: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#6b7280',
    letterSpacing: -0.5,
  },
  totalCard: {
    backgroundColor: '#10b981',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  totalLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.9,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  totalValue: {
    fontFamily: 'Inter-Regular',
    fontSize: 36,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: -1,
  },
  totalDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
    letterSpacing: -0.5,
  },
  emissionSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  emissionCards: {
    flexDirection: 'row',
    gap: 12,
  },
  quickActionsSection: {
    marginBottom: 32,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'space-between',
  },
});