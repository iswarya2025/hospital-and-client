
export interface User {
  name: string;
  email: string;
  defaultShip: string;
  preferredMode: 'Shortest' | 'Fuel-efficient' | 'Safe';
  notifications: 'Email' | 'Push' | 'None';
}

export interface Ship {
  id: string;
  name: string;
  status: 'Active' | 'Inactive' | 'In-Port';
  fuel: number; // percentage
  location: string;
}

export interface RoutePlan {
  mode: 'Shortest' | 'Fuel-efficient' | 'Safe';
  distance: number; // in km
  time: number; // in hours
  fuelEstimate: number; // in Liters
}

export interface WeatherData {
  windSpeed: number; // km/h
  waveHeight: number; // m
  rainChance: number; // percentage
  forecast: { time: string; temp: number }[];
}

export interface FuelData {
  currentLevel: number; // percentage
  range: number; // km
  consumptionHistory: { date: string; consumed: number; distance: number }[];
}

export interface AnalyticsData {
  tripsThisMonth: number;
  avgFuelSaved: number; // percentage
  routeModeUsage: { name: string; value: number }[];
}
