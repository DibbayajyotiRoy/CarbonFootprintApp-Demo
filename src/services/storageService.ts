import AsyncStorage from '@react-native-async-storage/async-storage';
import { DailyEmission, User } from '@/types';

const STORAGE_KEYS = {
  USER: 'carbon_user',
  DAILY_EMISSIONS: 'daily_emissions',
  ONBOARDING_COMPLETE: 'onboarding_complete',
};

let cachedUser: User | null = null;
let cachedEmissions: DailyEmission[] | null = null;

export const StorageService = {
  async getUser(): Promise<User | null> {
    try {
      if (cachedUser !== null) {
        return cachedUser;
      }
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      cachedUser = userData ? JSON.parse(userData) : null;
      return cachedUser;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  async saveUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      cachedUser = user;
    } catch (error) {
      console.error('Error saving user:', error);
    }
  },

  async getDailyEmissions(): Promise<DailyEmission[]> {
    try {
      if (cachedEmissions !== null) {
        return cachedEmissions;
      }
      const emissions = await AsyncStorage.getItem(STORAGE_KEYS.DAILY_EMISSIONS);
      cachedEmissions = emissions ? JSON.parse(emissions) : [];
      return cachedEmissions;
    } catch (error) {
      console.error('Error getting daily emissions:', error);
      return [];
    }
  },

  async saveDailyEmission(emission: DailyEmission): Promise<void> {
    try {
      const existing = await this.getDailyEmissions();
      const filtered = existing.filter(e => e.date !== emission.date);
      const updated = [...filtered, emission];
      await AsyncStorage.setItem(STORAGE_KEYS.DAILY_EMISSIONS, JSON.stringify(updated));
      cachedEmissions = updated;
    } catch (error) {
      console.error('Error saving daily emission:', error);
    }
  },

  async getEmissionByDate(date: string): Promise<DailyEmission | null> {
    try {
      const emissions = await this.getDailyEmissions();
      return emissions.find(e => e.date === date) || null;
    } catch (error) {
      console.error('Error getting emission by date:', error);
      return null;
    }
  },

  async getOnboardingComplete(): Promise<boolean> {
    try {
      const complete = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
      return complete === 'true';
    } catch (error) {
      console.error('Error getting onboarding status:', error);
      return false;
    }
  },

  async setOnboardingComplete(): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, 'true');
    } catch (error) {
      console.error('Error setting onboarding complete:', error);
    }
  },

  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
      cachedUser = null;
      cachedEmissions = null;
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  },
};