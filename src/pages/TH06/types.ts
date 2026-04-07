export type DestinationType = 'beach' | 'mountain' | 'city';

export interface Destination {
  id: string;
  name: string;
  location: string;
  type: DestinationType;
  price: number;
  rating: number;
  image: string;
  description: string;
  duration: number;
  foodCost: number;
  hotelCost: number;
  transportCost: number;
}

export interface ItineraryItem {
  id: string;
  day: number;
  destinationId: string;
  order: number;
}

export interface BudgetBreakdown {
  food: number;
  hotel: number;
  transport: number;
  total: number;
}

export interface AdminStats {
  totalItineraries: number;
  popularDestination: string;
  totalRevenue: number;
}