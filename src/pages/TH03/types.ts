
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface StaffItem {
  id: number;
  name: string;
  role: string;
  workingDays: string[];
  startTime: string;
  endTime: string;
  maxCustomersPerDay: number;
  rating: number;
}

export interface ServiceItem {
  id: number;
  name: string;
  price: number;
  duration: number; 
  description: string;
}

export interface AppointmentItem {
  id: number;
  customerName: string;
  serviceId: number;
  staffId: number;
  date: string;
  startTime: string;
  status: AppointmentStatus;
}

export interface ReviewItem {
  id: number;
  appointmentId: number;
  staffId: number;
  rating: number;
  comment: string;
  reply?: string;
  createdAt: string;
}