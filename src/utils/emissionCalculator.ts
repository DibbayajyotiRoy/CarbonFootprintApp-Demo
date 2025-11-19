import { DailyEmission, EmissionCategory, FoodItem, Vehicle } from '@/types';

// Emission factors (kg CO2 per unit)
const EMISSION_FACTORS = {
  // Travel (kg CO2 per km)
  travel: {
    car: 0.21,
    bus: 0.089,
    train: 0.041,
    bike: 0,
    walking: 0,
  },
  // Food (kg CO2 per kg)
  food: {
    beef: 27.0,
    lamb: 24.0,
    cheese: 13.5,
    chicken: 6.9,
    pork: 7.2,
    fish: 5.4,
    eggs: 4.5,
    rice: 2.7,
    vegetables: 2.0,
    fruits: 1.1,
    nuts: 2.3,
    legumes: 0.9,
  },
  // Energy (kg CO2 per kWh)
  energy: {
    electricity: {
      US: 0.45,
      EU: 0.30,
      India: 0.82,
      China: 0.68,
      default: 0.50,
    },
    gas: 2.0, // kg CO2 per cubic meter
  },
  // LPG (kg CO2 per kg)
  lpg: {
    cylinder: 2.98, // kg CO2 per kg of LPG
    cylinderWeight: 14.2, // kg per standard cylinder in India
  },
};

// Vehicle emission models
const VEHICLE_MODELS: Record<string, Vehicle> = {
  'Toyota Camry': {
    type: 'car',
    model: 'Toyota Camry',
    fuelEfficiency: 33, // mpg
    emissionFactor: 0.21,
  },
  'Honda Civic': {
    type: 'car',
    model: 'Honda Civic',
    fuelEfficiency: 36,
    emissionFactor: 0.19,
  },
  'Tesla Model 3': {
    type: 'car',
    model: 'Tesla Model 3',
    fuelEfficiency: 120, // MPGe
    emissionFactor: 0.05,
  },
};

export class EmissionCalculator {
  static calculateTravelEmission(
    distance: number,
    vehicleType: keyof typeof EMISSION_FACTORS.travel
  ): number {
    const factor = EMISSION_FACTORS.travel[vehicleType];
    return distance * factor;
  }

  static calculateFoodEmission(items: FoodItem[]): number {
    return items.reduce((total, item) => {
      const factor = EMISSION_FACTORS.food[item.name.toLowerCase()] || 2.0; // default
      return total + (item.quantity * factor);
    }, 0);
  }

  static calculateEnergyEmission(
    electricityKwh: number,
    gasUnits: number,
    region: string = 'default'
  ): number {
    const electricityFactor = EMISSION_FACTORS.energy.electricity[region as keyof typeof EMISSION_FACTORS.energy.electricity] || 
                            EMISSION_FACTORS.energy.electricity.default;
    
    const electricityEmission = electricityKwh * electricityFactor;
    const gasEmission = gasUnits * EMISSION_FACTORS.energy.gas;
    
    return electricityEmission + gasEmission;
  }

  static calculateLpgEmission(cylinders: number): number {
    const cylinderWeight = EMISSION_FACTORS.lpg.cylinderWeight;
    const emissionFactor = EMISSION_FACTORS.lpg.cylinder;
    return cylinders * cylinderWeight * emissionFactor;
  }

  static getVehicleByModel(modelName: string): Vehicle | null {
    return VEHICLE_MODELS[modelName] || null;
  }

  static calculateDailyTotal(category: EmissionCategory): number {
    return (
      category.travel.emission +
      category.food.emission +
      category.energy.emission
    );
  }

  // Simulated Gemini API calls (would connect to real backend)
  static async extractBillData(imageData: string): Promise<{
    electricityKwh: number;
    gasUnits: number;
    billingPeriod: string;
  }> {
    // Simulated response - would call Gemini Vision API
    const mockData = [
      {
        electricityKwh: 345.6,
        gasUnits: 56.2,
        billingPeriod: '2024-01',
      },
      {
        electricityKwh: 289.1,
        gasUnits: 48.9,
        billingPeriod: '2024-02',
      },
      {
        electricityKwh: 402.3,
        gasUnits: 61.7,
        billingPeriod: '2024-03',
      },
    ];
    return mockData[Math.floor(Math.random() * mockData.length)];
  }

  static async extractFoodItems(text: string): Promise<FoodItem[]> {
    // Simulated response - would call Gemini NLP API
    const commonFoods = ['chicken', 'rice', 'vegetables', 'beef', 'pasta'];
    return commonFoods.slice(0, Math.floor(Math.random() * 3) + 1).map(name => ({
      name,
      quantity: Math.random() * 0.5 + 0.1,
      unit: 'kg',
      emissionFactor: EMISSION_FACTORS.food[name as keyof typeof EMISSION_FACTORS.food] || 2.0,
    }));
  }

  static async extractLpgData(text: string): Promise<{
    consumerId: string;
    location: string;
    cylinders: number;
    month: string;
    year: number;
    plan: string;
  }> {
    // Extract LPG data from text using regex patterns
    const consumerIdMatch = text.match(/BG-\d+/);
    const locationMatch = text.match(/located in ([^.]+)/);
    const cylindersMatch = text.match(/took (\d+) cylinders?/);
    const monthMatch = text.match(/(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})/);
    const planMatch = text.match(/Non-subsidized plan|Subsidized plan/);
    
    return {
      consumerId: consumerIdMatch ? consumerIdMatch[0] : 'Unknown',
      location: locationMatch ? locationMatch[1] : 'Unknown',
      cylinders: cylindersMatch ? parseInt(cylindersMatch[1]) : 0,
      month: monthMatch ? monthMatch[1] : 'Unknown',
      year: monthMatch ? parseInt(monthMatch[2]) : new Date().getFullYear(),
      plan: planMatch ? planMatch[0] : 'Unknown',
    };
  }

  static async identifyVehicle(imageData: string): Promise<Vehicle | null> {
    // Simulated response - would call Gemini Vision API
    const models = Object.keys(VEHICLE_MODELS);
    const randomModel = models[Math.floor(Math.random() * models.length)];
    return VEHICLE_MODELS[randomModel];
  }

  static async generateLifestyleTips(
    emissions: DailyEmission[]
  ): Promise<{title: string; description: string; category: string}[]> {
    // Simulated response - would call Gemini Generative API
    return [
      {
        title: 'Reduce Travel Emissions',
        description: 'Consider carpooling or using public transport twice a week',
        category: 'travel',
      },
      {
        title: 'Plant-Based Meals',
        description: 'Try incorporating one vegetarian meal per day',
        category: 'food',
      },
      {
        title: 'Energy Conservation',
        description: 'Switch to LED bulbs and unplug devices when not in use',
        category: 'energy',
      },
    ];
  }
}