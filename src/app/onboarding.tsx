import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Card, Button, Input } from '@/components/common';
import { useAuth } from '@/contexts/AuthContext';
import { StorageService } from '@/services/storageService';

export default function OnboardingScreen() {
  const [name, setName] = useState('');
  const [diet, setDiet] = useState<'vegetarian' | 'vegan' | 'omnivore'>('omnivore');
  const [location, setLocation] = useState('US');
  const [energyProfile, setEnergyProfile] = useState<'low' | 'medium' | 'high'>('medium');
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { user, register } = useAuth();

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async () => {
    try {
      if (user) {
        // Update existing user preferences
        const updatedUser = {
          ...user,
          name: name || user.name,
          preferences: {
            diet,
            location,
            energyProfile,
          },
        };
        await StorageService.saveUser(updatedUser);
      } else {
        // Create new user
        await register({
          name: name || 'User',
          email: 'user@example.com',
          password: 'password',
          preferences: {
            diet,
            location,
            energyProfile,
          },
        });
      }
      
      await StorageService.setOnboardingComplete();
      router.replace('/(tabs)/dashboard');
    } catch (error) {
      console.error('Onboarding error:', error);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View>
            <Text style={styles.stepTitle}>Welcome to Carbon Tracker</Text>
            <Text style={styles.stepDescription}>
              Let's set up your profile to personalize your carbon footprint tracking
            </Text>
            <Card style={styles.stepCard}>
              <Input
                label="What's your name?"
                value={name}
                onChangeText={setName}
                placeholder="Enter your name"
              />
            </Card>
          </View>
        );

      case 2:
        return (
          <View>
            <Text style={styles.stepTitle}>Diet Preferences</Text>
            <Text style={styles.stepDescription}>
              Your diet has a significant impact on your carbon footprint
            </Text>
            <Card style={styles.stepCard}>
              <Text style={styles.optionTitle}>Select your diet type:</Text>
              {(['omnivore', 'vegetarian', 'vegan'] as const).map((option) => (
                <Button
                  key={option}
                  title={option.charAt(0).toUpperCase() + option.slice(1)}
                  onPress={() => setDiet(option)}
                  variant={diet === option ? 'primary' : 'secondary'}
                />
              ))}
            </Card>
          </View>
        );

      case 3:
        return (
          <View>
            <Text style={styles.stepTitle}>Location</Text>
            <Text style={styles.stepDescription}>
              Your location affects energy emission calculations
            </Text>
            <Card style={styles.stepCard}>
              <Text style={styles.optionTitle}>Select your region:</Text>
              {['US', 'EU', 'India', 'China'].map((option) => (
                <Button
                  key={option}
                  title={option}
                  onPress={() => setLocation(option)}
                  variant={location === option ? 'primary' : 'secondary'}
                />
              ))}
            </Card>
          </View>
        );

      case 4:
        return (
          <View>
            <Text style={styles.stepTitle}>Energy Profile</Text>
            <Text style={styles.stepDescription}>
              How would you describe your energy usage at home?
            </Text>
            <Card style={styles.stepCard}>
              <Text style={styles.optionTitle}>Energy consumption level:</Text>
              {(['low', 'medium', 'high'] as const).map((option) => (
                <Button
                  key={option}
                  title={option.charAt(0).toUpperCase() + option.slice(1)}
                  onPress={() => setEnergyProfile(option)}
                  variant={energyProfile === option ? 'primary' : 'secondary'}
                />
              ))}
            </Card>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {renderStep()}
          
          <View style={styles.progress}>
            <View style={styles.progressBar}>
              {[1, 2, 3, 4].map((item) => (
                <View
                  key={item}
                  style={[
                    styles.progressDot,
                    item <= step && styles.progressDotActive,
                  ]}
                />
              ))}
            </View>
          </View>

          <View style={styles.navigation}>
            {step > 1 && (
              <Button
                title="Back"
                onPress={() => setStep(step - 1)}
                variant="secondary"
              />
            )}
            <Button
              title={step === 4 ? 'Complete Setup' : 'Next'}
              onPress={handleNext}
            />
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
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    minHeight: '100%',
  },
  stepTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -1,
  },
  stepDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
    letterSpacing: -0.5,
  },
  stepCard: {
    marginBottom: 40,
  },
  optionTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  progress: {
    marginVertical: 40,
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#d1d5db',
    marginHorizontal: 4,
  },
  progressDotActive: {
    backgroundColor: '#10b981',
    width: 24,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
});