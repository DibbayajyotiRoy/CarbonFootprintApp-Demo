import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { Card, Button } from '@/components/common';
import { useAppData } from '@/hooks/useAppData';
import { EmissionCalculator } from '@/utils/emissionCalculator';
import { useAuth } from '@/contexts/AuthContext';
import { router } from 'expo-router';

export default function InsightsScreen() {
  const [insights, setInsights] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { todayEmission } = useAppData();
  const { user } = useAuth();

  const generateInsights = async () => {
    setIsLoading(true);
    try {
      // Simulate generating insights from historical data
      // In real app, would fetch historical emissions and call Gemini API
      const mockInsights = {
        weeklyAverage: 12.5,
        monthlyTrend: 'decreasing',
        comparisonToAverage: {
          userAverage: 10.2,
          countryAverage: 16.8,
          globalAverage: 4.8,
        },
        topCategories: [
          { name: 'Travel', percentage: 45, emission: 4.59 },
          { name: 'Food', percentage: 30, emission: 3.06 },
          { name: 'Energy', percentage: 25, emission: 2.55 },
        ],
        tips: [
          {
            title: 'Reduce Car Usage',
            description: 'Try carpooling twice a week to save 2.4 kg CO₂',
            impact: 'high',
            category: 'travel',
          },
          {
            title: 'Plant-Based Meals',
            description: 'Replace beef with chicken 3 times a week to save 3.2 kg CO₂',
            impact: 'high',
            category: 'food',
          },
          {
            title: 'Energy Conservation',
            description: 'Switch to LED bulbs to save 0.8 kg CO₂ daily',
            impact: 'medium',
            category: 'energy',
          },
        ],
        weeklyGoal: {
          current: 42.5,
          target: 35.0,
          progress: 0.82,
        },
      };
      
      setInsights(mockInsights);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate insights');
    } finally {
      setIsLoading(false);
    }
  };

  const exportData = () => {
    Alert.alert('Export', 'Data export feature coming soon');
  };

  const resetData = () => {
    Alert.alert(
      'Reset Data',
      'Are you sure you want to reset all emission data? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          onPress: () => Alert.alert('Success', 'Data reset successfully'),
          style: 'destructive'
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Insights & Analytics</Text>
          <Text style={styles.subtitle}>
            Understand your carbon footprint patterns
          </Text>

          {/* Generate Insights Button */}
          <Card style={styles.generateCard}>
            <Button
              title={isLoading ? 'Analyzing...' : 'Generate Insights'}
              onPress={generateInsights}
              loading={isLoading}
            />
          </Card>

          {/* Weekly Progress */}
          {insights && (
            <Card style={styles.progressCard}>
              <Text style={styles.sectionTitle}>Weekly Progress</Text>
              
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { width: `${insights.weeklyGoal.progress * 100}%` }
                  ]} 
                />
              </View>
              
              <Text style={styles.progressText}>
                {insights.weeklyGoal.current.toFixed(1)} kg / {insights.weeklyGoal.target} kg goal
              </Text>
            </Card>
          )}

          {/* Comparison to Averages */}
          {insights && (
            <Card style={styles.comparisonCard}>
              <Text style={styles.sectionTitle}>Your vs Average</Text>
              
              <View style={styles.comparisonRow}>
                <Text style={styles.comparisonLabel}>Your Daily</Text>
                <Text style={styles.comparisonValue}>
                  {insights.comparisonToAverage.userAverage.toFixed(1)} kg
                </Text>
              </View>
              
              <View style={styles.comparisonRow}>
                <Text style={styles.comparisonLabel}>Country Average</Text>
                <Text style={styles.comparisonValue}>
                  {insights.comparisonToAverage.countryAverage.toFixed(1)} kg
                </Text>
              </View>
              
              <View style={styles.comparisonRow}>
                <Text style={styles.comparisonLabel}>Global Average</Text>
                <Text style={styles.comparisonValue}>
                  {insights.comparisonToAverage.globalAverage.toFixed(1)} kg
                </Text>
              </View>
            </Card>
          )}

          {/* Top Categories */}
          {insights && (
            <Card style={styles.categoriesCard}>
              <Text style={styles.sectionTitle}>Emissions by Category</Text>
              
              {insights.topCategories.map((category: any, index: number) => (
                <View key={index} style={styles.categoryRow}>
                  <Text style={styles.categoryName}>{category.name}</Text>
                  <View style={styles.categoryBar}>
                    <View 
                      style={[
                        styles.categoryFill,
                        { width: `${category.percentage}%` }
                      ]} 
                    />
                  </View>
                  <Text style={styles.categoryEmission}>
                    {category.emission.toFixed(2)} kg
                  </Text>
                </View>
              ))}
            </Card>
          )}

          {/* Personalized Tips */}
          {insights && (
            <Card style={styles.tipsCard}>
              <Text style={styles.sectionTitle}>Personalized Tips</Text>
              
              {insights.tips.map((tip: any, index: number) => (
                <View key={index} style={styles.tipItem}>
                  <View style={styles.tipHeader}>
                    <Text style={styles.tipTitle}>{tip.title}</Text>
                    <View style={[
                      styles.impactBadge,
                      tip.impact === 'high' && styles.impactHigh,
                      tip.impact === 'medium' && styles.impactMedium,
                      tip.impact === 'low' && styles.impactLow,
                    ]}>
                      <Text style={styles.impactText}>
                        {tip.impact.toUpperCase()}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.tipDescription}>{tip.description}</Text>
                </View>
              ))}
            </Card>
          )}

          {/* Settings */}
          <Card style={styles.settingsCard}>
            <Text style={styles.sectionTitle}>Settings</Text>
            
            <Button
              title="Export Data"
              onPress={exportData}
              variant="secondary"
            />
            
            <View style={styles.settingsButtons}>
              <Button
                title="Edit Profile"
                onPress={() => router.push('/(tabs)/profile')}
                variant="secondary"
                style={styles.settingsButton}
              />
              
              <Button
                title="Reset Data"
                onPress={resetData}
                variant="secondary"
                style={styles.settingsButton}
              />
            </View>
          </Card>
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
  generateCard: {
    marginBottom: 24,
  },
  progressCard: {
    marginBottom: 24,
  },
  comparisonCard: {
    marginBottom: 24,
  },
  categoriesCard: {
    marginBottom: 24,
  },
  tipsCard: {
    marginBottom: 24,
  },
  settingsCard: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10b981',
  },
  progressText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  comparisonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  comparisonLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#374151',
    letterSpacing: -0.5,
  },
  comparisonValue: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    letterSpacing: -0.5,
  },
  categoryRow: {
    marginBottom: 12,
  },
  categoryName: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  categoryBar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },
  categoryFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
  },
  categoryEmission: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'right',
    letterSpacing: -0.5,
  },
  tipItem: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
  },
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
    letterSpacing: -0.5,
  },
  impactBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  impactHigh: {
    backgroundColor: '#ef444420',
  },
  impactMedium: {
    backgroundColor: '#f59e0b20',
  },
  impactLow: {
    backgroundColor: '#10b98120',
  },
  impactText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
  impactHigh: {
    color: '#ef4444',
  },
  impactMedium: {
    color: '#f59e0b',
  },
  impactLow: {
    color: '#10b981',
  },
  tipDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#6b7280',
    lineHeight: 16,
    letterSpacing: -0.5,
  },
  settingsButtons: {
    gap: 12,
    marginTop: 16,
  },
  settingsButton: {
    marginBottom: 8,
  },
});