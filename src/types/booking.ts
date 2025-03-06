export interface BookingType {
  id: string;
  userId: string;
  courtNumber: number;
  date: string;
  startTime: string;
  endTime: string;
  price: number;
  tax?: number;
  totalWithTax?: number;
  courtName?: string;
  duration?: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
  updatedAt: string;
} 