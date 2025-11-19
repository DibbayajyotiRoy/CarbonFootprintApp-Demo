import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert, Image, TouchableOpacity } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Card, Button } from '@/components/common';
import * as ImagePicker from 'expo-image-picker';
import { useAppData } from '@/hooks/useAppData';
import { EmissionCalculator } from '@/utils/emissionCalculator';

export default function ScanBillScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const { addEnergyEmission, user } = useAppData();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    checkPermissions();
  }, []);

  useFocusEffect(
    useCallback(() => {
      // Only reset on first load
      if (isFirstLoad.current) {
        isFirstLoad.current = false;
        setImage(null);
        setExtractedData(null);
      }
    }, [])
  );

  const checkPermissions = async () => {
    const cameraStatus = await ImagePicker.requestCameraPermissionsAsync();
    const mediaStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    setHasPermission(
      cameraStatus.status === 'granted' && mediaStatus.status === 'granted'
    );
  };

  const pickImage = async () => {
    if (hasPermission === false) {
      Alert.alert(
        'Permission Required',
        'Please grant camera and photo library permissions to use this feature.',
        [{ text: 'OK' }]
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
      setExtractedData(null);
    }
  };

  const takePhoto = async () => {
    if (hasPermission === false) {
      Alert.alert(
        'Permission Required',
        'Please grant camera permission to use this feature.',
        [{ text: 'OK' }]
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
      setExtractedData(null);
    }
  };

  const processImage = async () => {
    if (!image) {
      Alert.alert('Error', 'Please select or take a photo first');
      return;
    }

    setIsProcessing(true);
    try {
      // Simulate Gemini Vision OCR processing
      const data = await EmissionCalculator.extractBillData(image);
      setExtractedData(data);
      Alert.alert('Success', 'Bill data extracted successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to process bill image');
    } finally {
      setIsProcessing(false);
    }
  };

  const saveEnergyData = async () => {
    if (!extractedData) {
      Alert.alert('Error', 'Please process the bill first');
      return;
    }

    try {
      await addEnergyEmission(
        extractedData.electricityKwh,
        extractedData.gasUnits
      );
      Alert.alert('Success', 'Energy emission added successfully!');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save energy data');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Scan Utility Bill</Text>
          <Text style={styles.subtitle}>
            Extract energy usage from your utility bills
          </Text>

          {/* Image selection */}
          <Card style={styles.imageCard}>
            <Text style={styles.sectionTitle}>Step 1: Select Bill Image</Text>
            
            <View style={styles.imageButtons}>
              <Button
                title="📷 Take Photo"
                onPress={takePhoto}
                variant="secondary"
                style={styles.imageButton}
              />
              <Button
                title="🖼️ Choose from Gallery"
                onPress={pickImage}
                variant="secondary"
                style={styles.imageButton}
              />
            </View>

            {image && (
              <View style={styles.imagePreview}>
                <Image 
                  source={{ uri: image }} 
                  style={styles.image} 
                  resizeMode="contain" 
                />
                <TouchableOpacity onPress={() => setImage(null)}>
                  <Text style={styles.removeText}>Remove Image</Text>
                </TouchableOpacity>
              </View>
            )}
          </Card>

          {/* Processing */}
          {image && (
            <Card style={styles.processCard}>
              <Text style={styles.sectionTitle}>Step 2: Extract Data</Text>
              
              <Button
                title={isProcessing ? 'Processing...' : 'Extract Bill Data'}
                onPress={processImage}
                loading={isProcessing}
                disabled={isProcessing}
              />
            </Card>
          )}

          {/* Results */}
          {extractedData && (
            <Card style={styles.resultsCard}>
              <Text style={styles.sectionTitle}>Step 3: Review & Save</Text>
              
              <View style={styles.dataRow}>
                <Text style={styles.dataLabel}>Electricity Usage:</Text>
                <Text style={styles.dataValue}>{extractedData.electricityKwh.toFixed(1)} kWh</Text>
              </View>
              
              <View style={styles.dataRow}>
                <Text style={styles.dataLabel}>Gas Usage:</Text>
                <Text style={styles.dataValue}>{extractedData.gasUnits.toFixed(1)} units</Text>
              </View>
              
              <View style={styles.dataRow}>
                <Text style={styles.dataLabel}>Billing Period:</Text>
                <Text style={styles.dataValue}>{extractedData.billingPeriod}</Text>
              </View>

              <View style={styles.emissionPreview}>
                <Text style={styles.emissionLabel}>
                  Estimated CO₂: {(
                    extractedData.electricityKwh * 0.5 + // Rough calculation
                    extractedData.gasUnits * 2.0
                  ).toFixed(2)} kg
                </Text>
                <Text style={styles.emissionNote}>
                  Based on {user?.preferences.location || 'default'} energy mix
                </Text>
              </View>

              <Button
                title="Save Energy Emission"
                onPress={saveEnergyData}
              />
            </Card>
          )}

          {/* Tips */}
          <Card style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>Scanning Tips</Text>
            <Text style={styles.tipsText}>
              • Ensure good lighting when taking photos{'\n'}
              • Place bill on flat surface{'\n'}
              • Capture entire bill including meter readings{'\n'}
              • Make sure text is clear and readable{'\n'}
              • Works best with electricity and gas bills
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
  imageCard: {
    marginBottom: 24,
  },
  processCard: {
    marginBottom: 24,
  },
  resultsCard: {
    marginBottom: 24,
  },
  tipsCard: {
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
  imageButtons: {
    gap: 12,
  },
  imageButton: {
    marginBottom: 8,
  },
  imagePreview: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  removeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#dc2626',
    textAlign: 'center',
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
  tipsTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  tipsText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    letterSpacing: -0.5,
  },
});