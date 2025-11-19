import AsyncStorage from '@react-native-async-storage/async-storage';
import { DailyEmission, User } from '@/types';

const STORAGE_KEYS = {
  USER: 'carbon_user',
  DAILY_EMISSIONS: 'daily_emissions',
  ONBOARDING_COMPLETE: 'onboarding_complete',
  LPG_RECORDS: 'lpg_records',
};

interface LpgRecord {
  id: string;
  userId: string;
  date: string;
  cylinders: number;
  consumerId: string;
  location: string;
  month: string;
  year: number;
  plan: string;
  emission: number;
}

let cachedUser: User | null = null;
let cachedEmissions: DailyEmission[] | null = null;
let cachedLpgRecords: LpgRecord[] | null = null;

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
      cachedLpgRecords = null;
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  },

  async saveLpgRecord(record: LpgRecord): Promise<void> {
    try {
      const existing = await this.getLpgRecords();
      const filtered = existing.filter(r => r.id !== record.id);
      const updated = [...filtered, record];
      await AsyncStorage.setItem(STORAGE_KEYS.LPG_RECORDS, JSON.stringify(updated));
      cachedLpgRecords = updated;
    } catch (error) {
      console.error('Error saving LPG record:', error);
    }
  },

  async getLpgRecords(): Promise<LpgRecord[]> {
    try {
      if (cachedLpgRecords !== null) {
        return cachedLpgRecords;
      }
      const records = await AsyncStorage.getItem(STORAGE_KEYS.LPG_RECORDS);
      cachedLpgRecords = records ? JSON.parse(records) : [];
      return cachedLpgRecords;
    } catch (error) {
      console.error('Error getting LPG records:', error);
      return [];
    }
  },

  async getLpgRecordsByUserId(userId: string): Promise<LpgRecord[]> {
    try {
      const records = await this.getLpgRecords();
      return records.filter(r => r.userId === userId);
    } catch (error) {
      console.error('Error getting LPG records by user:', error);
      return [];
    }
  },
};