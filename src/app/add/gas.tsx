import React, { useState, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Card, Button, Input } from '@/components/common';
import { useAppData } from '@/hooks/useAppData';
import { EmissionCalculator } from '@/utils/emissionCalculator';

export default function AddGasScreen() {
  const [lpgText, setLpgText] = useState('');
  const [extractedData, setExtractedData] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { addLpgEmission } = useAppData();
  const isFirstLoad = useRef(true);

  useFocusEffect(
    useCallback(() => {
      // Only reset on first load
      if (isFirstLoad.current) {
        isFirstLoad.current = false;
        setLpgText('');
        setExtractedData(null);
      }
    }, [])
  );

  const extractLpgData = async () => {
    if (!lpgText.trim()) {
      Alert.alert('Error', 'Please enter LPG bill text');
      return;
    }

    setIsProcessing(true);
    try {
      const data = await EmissionCalculator.extractLpgData(lpgText);
      setExtractedData(data);
      Alert.alert('Success', 'LPG data extracted successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to extract LPG data');
    } finally {
      setIsProcessing(false);
    }
  };

  const saveLpgEmission = async () => {
    if (!extractedData || extractedData.cylinders === 0) {
      Alert.alert('Error', 'Please extract LPG data first or check if cylinders were found');
      return;
    }

    setIsLoading(true);
    try {
      await addLpgEmission(extractedData.cylinders, extractedData);
      Alert.alert('Success', 'LPG emission added successfully!');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to add LPG emission');
    } finally {
      setIsLoading(false);
    }
  };

  const exampleText = "Bharat Gas consumer BG-89234155 located in Udaipur Gomati Tripura. Non-subsidized plan. In July 2024, consumer took 2 cylinders.";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Add LPG Gas Emission</Text>
          <Text style={styles.subtitle}>
            Track your LPG gas cylinder consumption
          </Text>

          <Card style={styles.form}>
            <Input
              label="LPG Bill Text"
              value={lpgText}
              onChangeText={setLpgText}
              placeholder="Paste your LPG bill text here..."
              multiline
            />

            <Button
              title="Example Text"
              onPress={() => setLpgText(exampleText)}
              variant="secondary"
              style={styles.exampleButton}
            />

            <Button
              title={isProcessing ? 'Extracting...' : 'Extract LPG Data'}
              onPress={extractLpgData}
              loading={isProcessing}
              disabled={isProcessing}
              style={styles.extractButton}
            />
          </Card>

          {/* Extracted Data Display */}
          {extractedData && (
            <Card style={styles.resultsCard}>
              <Text style={styles.sectionTitle}>Extracted Data</Text>
              
              <View style={styles.dataRow}>
                <Text style={styles.dataLabel}>Consumer ID:</Text>
                <Text style={styles.dataValue}>{extractedData.consumerId}</Text>
              </View>
              
              <View style={styles.dataRow}>
                <Text style={styles.dataLabel}>Location:</Text>
                <Text style={styles.dataValue}>{extractedData.location}</Text>
              </View>
              
              <View style={styles.dataRow}>
                <Text style={styles.dataLabel}>Cylinders:</Text>
                <Text style={styles.dataValue}>{extractedData.cylinders}</Text>
              </View>
              
              <View style={styles.dataRow}>
                <Text style={styles.dataLabel}>Period:</Text>
                <Text style={styles.dataValue}>{extractedData.month} {extractedData.year}</Text>
              </View>
              
              <View style={styles.dataRow}>
                <Text style={styles.dataLabel}>Plan:</Text>
                <Text style={styles.dataValue}>{extractedData.plan}</Text>
              </View>

              <View style={styles.emissionPreview}>
                <Text style={styles.emissionLabel}>
                  Estimated CO₂: {(
                    EmissionCalculator.calculateLpgEmission(extractedData.cylinders)
                  ).toFixed(2)} kg
                </Text>
                <Text style={styles.emissionNote}>
                  {extractedData.cylinders} × {14.2} kg/cylinder × 2.98 kg CO₂/kg
                </Text>
              </View>

              <Button
                title="Save LPG Emission"
                onPress={saveLpgEmission}
                loading={isLoading}
                disabled={extractedData.cylinders === 0}
                style={styles.saveButton}
              />
            </Card>
          )}

          <Card style={styles.infoCard}>
            <Text style={styles.infoTitle}>LPG Emission Guide</Text>
            <Text style={styles.infoText}>
              • Standard cylinder: 14.2 kg LPG{'\n'}
              • Emission factor: 2.98 kg CO₂ per kg LPG{'\n'}
              • One cylinder ≈ 42.3 kg CO₂{'\n'}
              {'\n'}
              This calculator automatically extracts data from your LPG bill text including consumer ID, location, number of cylinders, and billing period.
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
  exampleButton: {
    marginTop: 12,
  },
  extractButton: {
    marginTop: 12,
  },
  resultsCard: {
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
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  dataLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#374151',
    letterSpacing: -0.5,
  },
  dataValue: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    letterSpacing: -0.5,
  },
  emissionPreview: {
    backgroundColor: '#10b98120',
    padding: 12,
    borderRadius: 8,
    marginVertical: 16,
  },
  emissionLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#10b981',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  emissionNote: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#6b7280',
    letterSpacing: -0.5,
  },
  saveButton: {
    marginTop: 16,
  },
  infoCard: {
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