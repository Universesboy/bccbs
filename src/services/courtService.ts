import { Court, TimeSlot } from '../types';

// Mock court data
const courts: Court[] = [
  {
    id: '1',
    name: 'Court A',
    description: 'Premium indoor court with professional flooring',
    type: 'indoor',
    imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hourlyRate: 28, // Base rate for weekdays before 5pm
  },
  {
    id: '2',
    name: 'Court B',
    description: 'Standard indoor court, perfect for casual games',
    type: 'indoor',
    imageUrl: 'https://images.unsplash.com/photo-1613741605040-5b5ce9bb2e3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hourlyRate: 28, // Base rate for weekdays before 5pm
  },
  {
    id: '3',
    name: 'Court C',
    description: 'Outdoor court with excellent lighting for evening games',
    type: 'outdoor',
    imageUrl: 'https://images.unsplash.com/photo-1613053341085-db794820ce43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hourlyRate: 28, // Base rate for weekdays before 5pm
  },
  {
    id: '4',
    name: 'Court D',
    description: 'Premium indoor court with tournament-grade facilities',
    type: 'indoor',
    imageUrl: 'https://images.unsplash.com/photo-1613918431747-c94127682ef1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hourlyRate: 28, // Base rate for weekdays before 5pm
  },
];

// Utility function to generate time slots for a day
const generateTimeSlots = (date: string): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const selectedDate = new Date(date);
  const dayOfWeek = selectedDate.getDay(); // 0 = Sunday, 6 = Saturday
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  
  // Operating hours: 9 AM to 11 PM (last booking at 10 PM)
  for (let hour = 9; hour < 23; hour++) {
    const startHour = `${hour < 10 ? '0' + hour : hour}:00`;
    
    // Determine if this is a peak time (after 5pm or weekend)
    const isPeakTime = hour >= 17 || isWeekend;
    
    slots.push({
      id: `${date}-${startHour}`,
      startTime: startHour,
      endTime: `${hour + 1 < 10 ? '0' + (hour + 1) : hour + 1}:00`,
      isAvailable: Math.random() > 0.3, // Randomly mark slots as available or not
      isPeakTime: isPeakTime,
    });
  }
  return slots;
};

// Function to calculate hourly rate based on time and day
export const getHourlyRate = (date: string, startTime: string): number => {
  const selectedDate = new Date(date);
  const dayOfWeek = selectedDate.getDay(); // 0 = Sunday, 6 = Saturday
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  
  // If it's a weekend, always use peak rate
  if (isWeekend) {
    return 34;
  }
  
  // Extract hour from startTime (format: "HH:MM")
  const hour = parseInt(startTime.split(':')[0], 10);
  
  // Determine if this is peak time (after 5pm on weekdays)
  const isPeakTime = hour >= 17;
  
  // Return appropriate rate
  return isPeakTime ? 34 : 28;
};

// Service functions
export const getCourts = async (): Promise<Court[]> => {
  // In a real app, this would be an API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(courts), 500);
  });
};

export const getCourt = async (id: string): Promise<Court | undefined> => {
  // In a real app, this would be an API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(courts.find(court => court.id === id)), 500);
  });
};

export const getAvailableTimeSlots = async (courtId: string, date: string): Promise<TimeSlot[]> => {
  // In a real app, this would be an API call that checks actual availability
  return new Promise((resolve) => {
    setTimeout(() => resolve(generateTimeSlots(date)), 500);
  });
}; 