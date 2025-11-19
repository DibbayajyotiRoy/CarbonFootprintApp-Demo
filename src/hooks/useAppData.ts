import { useState, useEffect } from 'react';
import { DailyEmission, User } from '@/types';
import { StorageService } from '@/services/storageService';
import { EmissionCalculator } from '@/utils/emissionCalculator';

export const useAppData = () => {
  const [user, setUser] = useState<User | null>(null);
  const [todayEmission, setTodayEmission] = useState<DailyEmission | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const userData = await StorageService.getUser();
      setUser(userData);

      if (userData) {
        const today = new Date().toISOString().split('T')[0];
        const todayData = await StorageService.getEmissionByDate(today);
        
        if (!todayData) {
          const newEmission: DailyEmission = {
            id: Date.now().toString(),
            userId: userData.id,
            date: today,
            travelEmission: 0,
            foodEmission: 0,
            energyEmission: 0,
            miscEmission: 0,
            totalEmission: 0,
          };
          await StorageService.saveDailyEmission(newEmission);
          setTodayEmission(newEmission);
        } else {
          setTodayEmission(todayData);
        }
      }
    } catch (error) {
      console.error('Error loading app data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateTodayEmission = async (updates: Partial<DailyEmission>) => {
    if (!todayEmission || !user) return;

    const updated = {
      ...todayEmission,
      ...updates,
      totalEmission: (updates.travelEmission ?? todayEmission.travelEmission) +
                   (updates.foodEmission ?? todayEmission.foodEmission) +
                   (updates.energyEmission ?? todayEmission.energyEmission) +
                   (updates.miscEmission ?? todayEmission.miscEmission),
    };

    await StorageService.saveDailyEmission(updated);
    setTodayEmission(updated);
  };

  const addTravelEmission = async (distance: number, vehicleType: string) => {
    const emission = EmissionCalculator.calculateTravelEmission(
      distance,
      vehicleType as keyof typeof EmissionCalculator
    );
    await updateTodayEmission({
      travelEmission: (todayEmission?.travelEmission || 0) + emission,
    });
  };

  const addFoodEmission = async (items: {name: string; quantity: number}[]) => {
    const foodItems = items.map(item => ({
      ...item,
      unit: 'kg',
      emissionFactor: 2.0, // default, would be looked up
    }));
    const emission = EmissionCalculator.calculateFoodEmission(foodItems);
    await updateTodayEmission({
      foodEmission: (todayEmission?.foodEmission || 0) + emission,
    });
  };

  const addEnergyEmission = async (electricityKwh: number, gasUnits: number) => {
    const region = user?.preferences.location || 'default';
    const emission = EmissionCalculator.calculateEnergyEmission(
      electricityKwh,
      gasUnits,
      region
    );
    await updateTodayEmission({
      energyEmission: (todayEmission?.energyEmission || 0) + emission,
    });
  };

  const addLpgEmission = async (cylinders: number, extractedData?: any) => {
    const emission = EmissionCalculator.calculateLpgEmission(cylinders);
    await updateTodayEmission({
      energyEmission: (todayEmission?.energyEmission || 0) + emission,
    });
    
    // Save LPG details to storage for future reference
    if (extractedData) {
      await StorageService.saveLpgRecord({
        id: Date.now().toString(),
        userId: user?.id || '',
        date: new Date().toISOString().split('T')[0],
        cylinders,
        consumerId: extractedData.consumerId,
        location: extractedData.location,
        month: extractedData.month,
        year: extractedData.year,
        plan: extractedData.plan,
        emission,
      });
    }
  };

  return {
    user,
    todayEmission,
    isLoading,
    loadData,
    updateTodayEmission,
    addTravelEmission,
    addFoodEmission,
    addEnergyEmission,
    addLpgEmission,
  };
};