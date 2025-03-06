export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Court {
  id: string;
  name: string;
  description: string;
  type: 'indoor' | 'outdoor';
  imageUrl?: string;
  hourlyRate: number;
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  isPeakTime?: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  courtId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  totalAmount: number;
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<User>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface BookingFormData {
  courtId: string;
  date: string;
  startTime: string;
  endTime: string;
}

// Re-export the BookingType from the booking.ts file
export type { BookingType } from './booking'; 