export interface User {
  id: string;
  name: string;
  email: string;
  preferences: {
    diet: 'vegetarian' | 'vegan' | 'omnivore';
    location: string;
    energyProfile: 'low' | 'medium' | 'high';
  };
}

export interface DailyEmission {
  id: string;
  userId: string;
  date: string;
  travelEmission: number;
  foodEmission: number;
  energyEmission: number;
  miscEmission: number;
  totalEmission: number;
}

export interface RawInput {
  id: string;
  userId: string;
  type: 'ocr' | 'voice' | 'grocery_list' | 'vehicle_photo';
  fileUrl?: string;
  extractedJson?: object;
  createdAt: string;
}

export interface EmissionCategory {
  travel: {
    distance: number;
    vehicleType: 'car' | 'bus' | 'train' | 'bike' | 'walking';
    emission: number;
  };
  food: {
    items: FoodItem[];
    emission: number;
  };
  energy: {
    electricityKwh: number;
    gasUnits: number;
    emission: number;
  };
}

export interface FoodItem {
  name: string;
  quantity: number;
  unit: string;
  emissionFactor: number;
}

export interface Vehicle {
  type: string;
  model: string;
  fuelEfficiency: number;
  emissionFactor: number;
}

export interface AILifestyleTip {
  id: string;
  title: string;
  description: string;
  category: 'travel' | 'food' | 'energy' | 'general';
  impact: 'low' | 'medium' | 'high';
}