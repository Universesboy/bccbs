import axios from 'axios';
import { BookingType } from '../types/booking';

// TODO: Replace with actual API URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Mock data for development until backend is connected
const MOCK_BOOKINGS: BookingType[] = [
  {
    id: 'b1a2c3d4',
    userId: 'u1234567',
    courtNumber: 3,
    date: new Date(Date.now() + 86400000 * 2).toISOString(), // 2 days in future
    startTime: '14:00',
    endTime: '15:00',
    price: 28,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'e5f6g7h8',
    userId: 'u1234567',
    courtNumber: 1,
    date: new Date(Date.now() + 86400000 * 5).toISOString(), // 5 days in future
    startTime: '18:00',
    endTime: '19:00',
    price: 34,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'i9j0k1l2',
    userId: 'u1234567',
    courtNumber: 4,
    date: new Date(Date.now() - 86400000 * 3).toISOString(), // 3 days in past
    startTime: '10:00',
    endTime: '12:00',
    price: 56,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Function to fetch user's bookings
export const getMyBookings = async (): Promise<BookingType[]> => {
  try {
    // For development with mock data
    if (process.env.NODE_ENV === 'development') {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Try to get bookings from localStorage first
      const storedBookings = localStorage.getItem('bookings');
      if (storedBookings) {
        return JSON.parse(storedBookings);
      }
      
      // Fall back to mock data if no stored bookings
      return MOCK_BOOKINGS;
    }
    
    // For production
    const response = await axios.get(`${API_URL}/bookings/me`);
    return response.data;
  } catch (error) {
    console.error('Error fetching bookings:', error);
    throw error;
  }
};

// Function to create a new booking
export const createBooking = async (bookingData: Omit<BookingType, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Promise<BookingType> => {
  try {
    // For development with mock data
    if (process.env.NODE_ENV === 'development') {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newBooking: BookingType = {
        id: Math.random().toString(36).substring(2, 10),
        ...bookingData,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      // Store in localStorage to persist during development
      const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      const updatedBookings = [...existingBookings, newBooking];
      localStorage.setItem('bookings', JSON.stringify(updatedBookings));
      
      return newBooking;
    }
    
    // For production
    const response = await axios.post(`${API_URL}/bookings`, bookingData);
    return response.data;
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
};

// Function to update a booking
export const updateBooking = async (bookingId: string, updateData: Partial<BookingType>): Promise<BookingType> => {
  try {
    // For development with mock data
    if (process.env.NODE_ENV === 'development') {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const booking = MOCK_BOOKINGS.find(b => b.id === bookingId);
      if (!booking) throw new Error('Booking not found');
      
      const updatedBooking: BookingType = {
        ...booking,
        ...updateData,
        updatedAt: new Date().toISOString()
      };
      
      return updatedBooking;
    }
    
    // For production
    const response = await axios.put(`${API_URL}/bookings/${bookingId}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating booking:', error);
    throw error;
  }
};

// Function to cancel a booking
export const cancelBooking = async (bookingId: string): Promise<BookingType> => {
  try {
    // For development with mock data
    if (process.env.NODE_ENV === 'development') {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const booking = MOCK_BOOKINGS.find(b => b.id === bookingId);
      if (!booking) throw new Error('Booking not found');
      
      const cancelledBooking: BookingType = {
        ...booking,
        status: 'cancelled',
        updatedAt: new Date().toISOString()
      };
      
      return cancelledBooking;
    }
    
    // For production
    const response = await axios.post(`${API_URL}/bookings/${bookingId}/cancel`);
    return response.data;
  } catch (error) {
    console.error('Error cancelling booking:', error);
    throw error;
  }
};

// Function to get booking details
export const getBookingById = async (bookingId: string): Promise<BookingType> => {
  try {
    // For development with mock data
    if (process.env.NODE_ENV === 'development') {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const booking = MOCK_BOOKINGS.find(b => b.id === bookingId);
      if (!booking) throw new Error('Booking not found');
      
      return booking;
    }
    
    // For production
    const response = await axios.get(`${API_URL}/bookings/${bookingId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching booking details:', error);
    throw error;
  }
}; 