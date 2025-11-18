import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { Card, Button } from '@/components/common';
import { Audio } from 'expo-av';
import { useAppData } from '@/hooks/useAppData';
import { EmissionCalculator } from '@/utils/emissionCalculator';

export default function VoiceScreen() {
  const [isRecording, setIsRecording] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [analyzedData, setAnalyzedData] = useState<any>(null);
  const { addTravelEmission, addFoodEmission, addEnergyEmission } = useAppData();

  useEffect(() => {
    return () => {
      if (recording) {
        recording.stopAndUnloadAsync();
      }
    };
  }, [recording]);

  const startRecording = async () => {
    try {
      console.log('Requesting permissions..');
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      console.log('Starting recording..');
      const { recording } = await Audio.Recording.createAsync(
        Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY
      );
      setRecording(recording);
      setIsRecording(true);
      console.log('Recording started');
    } catch (err) {
      console.error('Failed to start recording', err);
      Alert.alert('Error', 'Failed to start recording');
    }
  };

  const stopRecording = async () => {
    console.log('Stopping recording..');
    setIsRecording(false);
    
    if (recording) {
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      console.log('Recording stopped and stored at', uri);
      
      // Simulate processing the audio (in real app, would send to Gemini STT)
      setIsProcessing(true);
      setTimeout(() => {
        const mockTranscript = "I drove 15 kilometers by car today and had chicken for dinner";
        setTranscript(mockTranscript);
        setIsProcessing(false);
      }, 2000);
      
      setRecording(null);
    }
  };

  const analyzeTranscript = async () => {
    if (!transcript) {
      Alert.alert('Error', 'No transcript to analyze');
      return;
    }

    setIsProcessing(true);
    try {
      // Simulate Gemini NLP analysis
      // In real app, this would extract travel, food, and energy info
      const mockAnalysis = {
        travel: [
          { distance: 15, vehicle: 'car' }
        ],
        food: [
          { name: 'chicken', quantity: 0.2 }
        ],
        energy: []
      };
      
      setAnalyzedData(mockAnalysis);
      Alert.alert('Analysis Complete', 'Data extracted from your voice input');
    } catch (error) {
      Alert.alert('Error', 'Failed to analyze transcript');
    } finally {
      setIsProcessing(false);
    }
  };

  const saveAnalyzedData = async () => {
    if (!analyzedData) {
      Alert.alert('Error', 'No analyzed data to save');
      return;
    }

    try {
      // Add travel emissions
      for (const travel of analyzedData.travel) {
        await addTravelEmission(travel.distance, travel.vehicle);
      }

      // Add food emissions
      if (analyzedData.food.length > 0) {
        await addFoodEmission(analyzedData.food);
      }

      Alert.alert('Success', 'All emissions saved successfully!');
      resetForm();
    } catch (error) {
      Alert.alert('Error', 'Failed to save emissions');
    }
  };

  const resetForm = () => {
    setTranscript('');
    setAnalyzedData(null);
    setRecording(null);
    setIsRecording(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Voice Input</Text>
          <Text style={styles.subtitle}>
            Describe your daily activities using your voice
          </Text>

          {/* Recording Section */}
          <Card style={styles.recordingCard}>
            <Text style={styles.sectionTitle}>Record Your Activities</Text>
            
            <View style={styles.recordingControls}>
              <Button
                title={isRecording ? '🛑 Stop Recording' : '🎤 Start Recording'}
                onPress={isRecording ? stopRecording : startRecording}
                variant={isRecording ? 'secondary' : 'primary'}
              />
            </View>

            {isRecording && (
              <View style={styles.recordingIndicator}>
                <View style={styles.recordingDot} />
                <Text style={styles.recordingText}>Recording...</Text>
              </View>
            )}

            {isProcessing && (
              <Text style={styles.processingText}>Processing audio...</Text>
            )}
          </Card>

          {/* Transcript Section */}
          {transcript && (
            <Card style={styles.transcriptCard}>
              <Text style={styles.sectionTitle}>Transcript</Text>
              
              <View style={styles.transcriptBox}>
                <Text style={styles.transcriptText}>{transcript}</Text>
              </View>

              <Button
                title="Analyze Transcript"
                onPress={analyzeTranscript}
                loading={isProcessing}
              />
            </Card>
          )}

          {/* Analyzed Data Section */}
          {analyzedData && (
            <Card style={styles.analyzedCard}>
              <Text style={styles.sectionTitle}>Extracted Data</Text>
              
              {analyzedData.travel.length > 0 && (
                <View style={styles.categorySection}>
                  <Text style={styles.categoryTitle}>Travel</Text>
                  {analyzedData.travel.map((item: any, index: number) => (
                    <Text key={index} style={styles.dataText}>
                      {item.distance} km by {item.vehicle}
                    </Text>
                  ))}
                </View>
              )}

              {analyzedData.food.length > 0 && (
                <View style={styles.categorySection}>
                  <Text style={styles.categoryTitle}>Food</Text>
                  {analyzedData.food.map((item: any, index: number) => (
                    <Text key={index} style={styles.dataText}>
                      {item.quantity} kg {item.name}
                    </Text>
                  ))}
                </View>
              )}

              <Button
                title="Save All Emissions"
                onPress={saveAnalyzedData}
              />
            </Card>
          )}

          {/* Voice Commands Guide */}
          <Card style={styles.guideCard}>
            <Text style={styles.guideTitle}>Voice Commands Guide</Text>
            <Text style={styles.guideText}>
              You can say things like:{'\n'}
              {'\n'}• "I drove 20 kilometers by car to work"{'\n'}
              • "I had chicken and rice for dinner"{'\n'}
              • "I took the bus for 10 kilometers"{'\n'}
              • "My electricity usage was 350 kWh this month"{'\n'}
              • "I walked 3 kilometers and ate a salad for lunch"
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
  recordingCard: {
    marginBottom: 24,
  },
  transcriptCard: {
    marginBottom: 24,
  },
  analyzedCard: {
    marginBottom: 24,
  },
  guideCard: {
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
  recordingControls: {
    alignItems: 'center',
    marginBottom: 16,
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  recordingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ef4444',
    marginRight: 8,
  },
  recordingText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#ef4444',
    letterSpacing: -0.5,
  },
  processingText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    fontStyle: 'italic',
    letterSpacing: -0.5,
  },
  transcriptBox: {
    backgroundColor: '#f3f4f6',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  transcriptText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#111827',
    lineHeight: 20,
    letterSpacing: -0.5,
  },
  categorySection: {
    marginBottom: 16,
  },
  categoryTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  dataText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  guideTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  guideText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    letterSpacing: -0.5,
  },
});