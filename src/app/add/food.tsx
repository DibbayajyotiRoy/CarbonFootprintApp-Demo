import React, { useState, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Card, Button, Input } from '@/components/common';
import { useAppData } from '@/hooks/useAppData';
import { EmissionCalculator } from '@/utils/emissionCalculator';

export default function AddFoodScreen() {
  const [foodItems, setFoodItems] = useState<{name: string; quantity: string}[]>([]);
  const [currentFood, setCurrentFood] = useState('');
  const [currentQuantity, setCurrentQuantity] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { addFoodEmission } = useAppData();
  const isFirstLoad = useRef(true);

  useFocusEffect(
    useCallback(() => {
      // Only reset on first load
      if (isFirstLoad.current) {
        isFirstLoad.current = false;
        setFoodItems([]);
        setCurrentFood('');
        setCurrentQuantity('');
      }
    }, [])
  );

  const addFoodItem = () => {
    if (!currentFood.trim() || !currentQuantity || parseFloat(currentQuantity) <= 0) {
      Alert.alert('Error', 'Please enter valid food item and quantity');
      return;
    }

    setFoodItems([...foodItems, { name: currentFood.trim(), quantity: currentQuantity }]);
    setCurrentFood('');
    setCurrentQuantity('');
  };

  const removeFoodItem = (index: number) => {
    setFoodItems(foodItems.filter((_, i) => i !== index));
  };

  const analyzeFoodText = async () => {
    if (!currentFood.trim()) {
      Alert.alert('Error', 'Please enter food description');
      return;
    }

    setIsAnalyzing(true);
    try {
      // Simulate Gemini NLP extraction
      const extractedItems = await EmissionCalculator.extractFoodItems(currentFood);
      const formattedItems = extractedItems.map(item => ({
        name: item.name,
        quantity: item.quantity.toString(),
      }));
      setFoodItems([...foodItems, ...formattedItems]);
      setCurrentFood('');
      Alert.alert('Success', `Extracted ${formattedItems.length} food items`);
    } catch (error) {
      Alert.alert('Error', 'Failed to analyze food text');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const saveFoodEmission = async () => {
    if (foodItems.length === 0) {
      Alert.alert('Error', 'Please add at least one food item');
      return;
    }

    setIsLoading(true);
    try {
      await addFoodEmission(foodItems.map(item => ({
        name: item.name,
        quantity: parseFloat(item.quantity),
      })));
      Alert.alert('Success', 'Food emission added successfully!');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to add food emission');
    } finally {
      setIsLoading(false);
    }
  };

  const commonFoods = [
    'Chicken', 'Beef', 'Rice', 'Vegetables', 'Pasta', 'Fish', 'Eggs', 'Bread'
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Add Food Emission</Text>
          <Text style={styles.subtitle}>
            Track your food carbon footprint
          </Text>

          <Card style={styles.form}>
            <Input
              label="Food Item (or meal description)"
              value={currentFood}
              onChangeText={setCurrentFood}
              placeholder="e.g., 'chicken curry with rice'"
            />

            <Input
              label="Quantity (kg)"
              value={currentQuantity}
              onChangeText={setCurrentQuantity}
              placeholder="Enter quantity in kg"
              keyboardType="numeric"
            />

            <View style={styles.buttonRow}>
              <Button
                title="Add Item"
                onPress={addFoodItem}
                style={styles.button}
              />
              <Button
                title="Analyze Text"
                onPress={analyzeFoodText}
                variant="secondary"
                loading={isAnalyzing}
                style={styles.button}
              />
            </View>
          </Card>

          {/* Common foods quick add */}
          <Card style={styles.quickAddCard}>
            <Text style={styles.quickAddTitle}>Quick Add Common Foods</Text>
            <View style={styles.commonFoods}>
              {commonFoods.map((food) => (
                <TouchableOpacity
                  key={food}
                  style={styles.quickAddButton}
                  onPress={() => {
                    setCurrentFood(food.toLowerCase());
                    setCurrentQuantity('0.2');
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={styles.quickAddButtonText}>{food}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Card>

          {/* Food items list */}
          {foodItems.length > 0 && (
            <Card style={styles.itemsCard}>
              <Text style={styles.itemsTitle}>Food Items ({foodItems.length})</Text>
              {foodItems.map((item, index) => (
                <View key={index} style={styles.foodItem}>
                  <View style={styles.foodItemInfo}>
                    <Text style={styles.foodItemName}>{item.name}</Text>
                    <Text style={styles.foodItemQuantity}>{item.quantity} kg</Text>
                  </View>
                  <Button
                    title="Remove"
                    onPress={() => removeFoodItem(index)}
                    variant="secondary"
                    style={styles.removeButton}
                  />
                </View>
              ))}
            </Card>
          )}

          <Button
            title="Save Food Emission"
            onPress={saveFoodEmission}
            loading={isLoading}
            disabled={foodItems.length === 0}
          />

          <Card style={styles.infoCard}>
            <Text style={styles.infoTitle}>Food Emission Guide</Text>
            <Text style={styles.infoText}>
              Beef: 27 kg CO₂/kg{'\n'}
              Lamb: 24 kg CO₂/kg{'\n'}
              Cheese: 13.5 kg CO₂/kg{'\n'}
              Chicken: 6.9 kg CO₂/kg{'\n'}
              Fish: 5.4 kg CO₂/kg{'\n'}
              Vegetables: 2.0 kg CO₂/kg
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
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  button: {
    flex: 1,
  },
  quickAddCard: {
    marginBottom: 24,
  },
  quickAddTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  commonFoods: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickAddButton: {
    minWidth: '45%',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#10b981',
    backgroundColor: 'transparent',
    alignItems: 'center',
    minHeight: 40,
  },
  quickAddButtonText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    fontWeight: '600',
    color: '#10b981',
    letterSpacing: -0.5,
  },
  itemsCard: {
    marginBottom: 24,
  },
  itemsTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  foodItemInfo: {
    flex: 1,
  },
  foodItemName: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    textTransform: 'capitalize',
    letterSpacing: -0.5,
  },
  foodItemQuantity: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#6b7280',
    letterSpacing: -0.5,
  },
  removeButton: {
    minWidth: 80,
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