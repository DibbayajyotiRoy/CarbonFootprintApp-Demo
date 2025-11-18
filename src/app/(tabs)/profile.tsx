import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Card, Button } from '@/components/common';
import { useAuth } from '@/contexts/AuthContext';
import { useAppData } from '@/hooks/useAppData';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { todayEmission } = useAppData();

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  const handleEditProfile = () => {
    router.push('/edit-profile');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Profile</Text>
          
          {/* User Info Card */}
          <Card style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.userName}>{user?.name || 'User'}</Text>
                <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
              </View>
            </View>
            
            <Button
              title="Edit Profile"
              onPress={handleEditProfile}
              variant="secondary"
            />
          </Card>

          {/* Preferences Card */}
          <Card style={styles.preferencesCard}>
            <Text style={styles.sectionTitle}>Your Preferences</Text>
            
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Diet Type</Text>
              <Text style={styles.preferenceValue}>
                {user?.preferences.diet?.charAt(0).toUpperCase() + user?.preferences.diet?.slice(1) || 'Not set'}
              </Text>
            </View>
            
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Location</Text>
              <Text style={styles.preferenceValue}>
                {user?.preferences.location || 'Not set'}
              </Text>
            </View>
            
            <View style={styles.preferenceItem}>
              <Text style={styles.preferenceLabel}>Energy Profile</Text>
              <Text style={styles.preferenceValue}>
                {user?.preferences.energyProfile?.charAt(0).toUpperCase() + user?.preferences.energyProfile?.slice(1) || 'Not set'}
              </Text>
            </View>
          </Card>

          {/* Today's Summary */}
          {todayEmission && (
            <Card style={styles.summaryCard}>
              <Text style={styles.sectionTitle}>Today's Summary</Text>
              
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Emissions</Text>
                <Text style={styles.summaryValue}>
                  {todayEmission.totalEmission.toFixed(2)} kg CO₂
                </Text>
              </View>
              
              <View style={styles.summaryBreakdown}>
                <Text style={styles.breakdownTitle}>Breakdown:</Text>
                <Text style={styles.breakdownText}>
                  Travel: {todayEmission.travelEmission.toFixed(2)} kg{'\n'}
                  Food: {todayEmission.foodEmission.toFixed(2)} kg{'\n'}
                  Energy: {todayEmission.energyEmission.toFixed(2)} kg{'\n'}
                  Other: {todayEmission.miscEmission.toFixed(2)} kg
                </Text>
              </View>
            </Card>
          )}

          {/* Stats Card */}
          <Card style={styles.statsCard}>
            <Text style={styles.sectionTitle}>Your Impact</Text>
            
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>7</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </View>
              
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>85</Text>
                <Text style={styles.statLabel}>Total kg CO₂</Text>
              </View>
              
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>12</Text>
                <Text style={styles.statLabel}>Trees Offset</Text>
              </View>
            </View>
          </Card>

          {/* Account Actions */}
          <Card style={styles.actionsCard}>
            <Text style={styles.sectionTitle}>Account</Text>
            
            <View style={styles.actionButtons}>
              <Button
                title="Export Data"
                onPress={() => router.push('/export')}
                variant="secondary"
                style={styles.actionButton}
              />
              
              <Button
                title="Settings"
                onPress={() => router.push('/settings')}
                variant="secondary"
                style={styles.actionButton}
              />
              
              <Button
                title="Help & Support"
                onPress={() => router.push('/help')}
                variant="secondary"
                style={styles.actionButton}
              />
              
              <Button
                title="Sign Out"
                onPress={handleLogout}
                style={styles.actionButton}
              />
            </View>
          </Card>

          {/* App Info */}
          <Card style={styles.infoCard}>
            <Text style={styles.appName}>Carbon Footprint Tracker</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
            <Text style={styles.appDescription}>
              Track your daily carbon footprint and get personalized tips to reduce your environmental impact.
            </Text>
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
    marginBottom: 24,
    letterSpacing: -1,
  },
  profileCard: {
    marginBottom: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontFamily: 'Inter-Regular',
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: 'Inter-Regular',
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  userEmail: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    letterSpacing: -0.5,
  },
  preferencesCard: {
    marginBottom: 24,
  },
  summaryCard: {
    marginBottom: 24,
  },
  statsCard: {
    marginBottom: 24,
  },
  actionsCard: {
    marginBottom: 24,
  },
  infoCard: {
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
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  preferenceLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#374151',
    letterSpacing: -0.5,
  },
  preferenceValue: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    letterSpacing: -0.5,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#374151',
    letterSpacing: -0.5,
  },
  summaryValue: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#10b981',
    letterSpacing: -0.5,
  },
  summaryBreakdown: {
    marginTop: 8,
  },
  breakdownTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    fontWeight: '500',
    color: '#6b7280',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  breakdownText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#6b7280',
    lineHeight: 16,
    letterSpacing: -0.5,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontFamily: 'Inter-Regular',
    fontSize: 24,
    fontWeight: '700',
    color: '#10b981',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  statLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    marginBottom: 8,
  },
  appName: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  appVersion: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  appDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
    letterSpacing: -0.5,
  },
});