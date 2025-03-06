import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Court, TimeSlot } from '../../types';
import { getCourts, getCourt, getAvailableTimeSlots, getHourlyRate } from '../../services/courtService';
import { createBooking, updateBooking, getBookingById } from '../../services/bookingService';
import Card, { CardBody, CardHeader, CardFooter } from '../common/Card';
import Button from '../common/Button';
import { useAuth } from '../../context/AuthContext';

interface BookingFormProps {
  preselectedCourtId?: string;
  bookingId?: string;
}

const BookingForm: React.FC<BookingFormProps> = ({ preselectedCourtId, bookingId }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [courts, setCourts] = useState<Court[]>([]);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(
    format(new Date(), 'yyyy-MM-dd')
  );
  const [availableTimeSlots, setAvailableTimeSlots] = useState<TimeSlot[]>([]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [duration, setDuration] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [currentHourlyRate, setCurrentHourlyRate] = useState<number>(28); // Default rate
  
  // Calculate today and max date (e.g., 30 days from now)
  const today = format(new Date(), 'yyyy-MM-dd');
  const maxDate = format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd');
  
  // Load courts on component mount
  useEffect(() => {
    const loadCourts = async () => {
      try {
        const courtsData = await getCourts();
        setCourts(courtsData);
        
        // If a court is preselected, set it as the selected court
        if (preselectedCourtId) {
          const court = await getCourt(preselectedCourtId);
          if (court) {
            setSelectedCourt(court);
          }
        } else if (courtsData.length > 0) {
          setSelectedCourt(courtsData[0]);
        }
      } catch (err) {
        setError('Failed to load courts. Please try again later.');
        console.error(err);
      }
    };
    
    loadCourts();
  }, [preselectedCourtId]);
  
  // Update hourly rate when date changes
  useEffect(() => {
    if (selectedDate && selectedTimeSlot) {
      updateHourlyRate(selectedDate, selectedTimeSlot);
    } else if (selectedDate) {
      // Default to the first available time slot for rate calculation
      const defaultTime = "09:00"; // 9 AM
      updateHourlyRate(selectedDate, defaultTime);
    }
  }, [selectedDate]);
  
  // Load booking data if in edit mode
  useEffect(() => {
    if (bookingId) {
      const loadBookingData = async () => {
        try {
          setLoading(true);
          setIsEdit(true);
          
          const booking = await getBookingById(bookingId);
          
          // Set the selected date
          setSelectedDate(booking.date.split('T')[0]); // Format ISO date to YYYY-MM-DD
          
          // Set the selected time slot
          setSelectedTimeSlot(booking.startTime);
          
          // Calculate and set duration based on start and end time
          const startHour = parseInt(booking.startTime.split(':')[0]);
          const endHour = parseInt(booking.endTime.split(':')[0]);
          const calculatedDuration = endHour - startHour;
          setDuration(calculatedDuration > 0 ? calculatedDuration : 1);
          
          // Find and set the selected court
          if (courts.length > 0) {
            const court = courts.find(c => c.id === booking.courtNumber.toString());
            if (court) {
              setSelectedCourt(court);
            }
          }
          
          // Update hourly rate based on selected date and time
          updateHourlyRate(booking.date.split('T')[0], booking.startTime);
          
          setError(null);
        } catch (err) {
          setError('Failed to load booking data. Please try again later.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      
      loadBookingData();
    }
  }, [bookingId, courts]);
  
  // Load time slots when court and date are selected
  useEffect(() => {
    const loadTimeSlots = async () => {
      if (!selectedCourt || !selectedDate) return;
      
      try {
        setLoading(true);
        const slots = await getAvailableTimeSlots(selectedCourt.id, selectedDate);
        setAvailableTimeSlots(slots);
        setLoading(false);
      } catch (err) {
        setError('Failed to load available time slots. Please try again later.');
        setLoading(false);
      }
    };
    
    loadTimeSlots();
  }, [selectedCourt, selectedDate]);
  
  // Reset selected time slot when available time slots change
  useEffect(() => {
    setSelectedTimeSlot('');
  }, [availableTimeSlots]);
  
  const handleCourtChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const courtId = e.target.value;
    
    if (!courtId) {
      setSelectedCourt(null);
      return;
    }
    
    try {
      const court = await getCourt(courtId);
      setSelectedCourt(court || null);
    } catch (err) {
      console.error(err);
    }
  };
  
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setSelectedDate(newDate);
    
    // When date changes, check if it's a weekend
    const selectedDay = new Date(newDate).getDay();
    const isWeekend = selectedDay === 0 || selectedDay === 6; // 0 = Sunday, 6 = Saturday
    
    // Update rate based on if it's a weekend
    if (isWeekend) {
      setCurrentHourlyRate(34); // Weekend rate
    } else {
      // For weekdays, depend on the time (default to regular hours if no time selected)
      if (selectedTimeSlot) {
        const hour = parseInt(selectedTimeSlot.split(':')[0], 10);
        setCurrentHourlyRate(hour >= 17 ? 34 : 28);
      } else {
        setCurrentHourlyRate(28); // Default to regular hours
      }
    }
  };
  
  const handleTimeSlotChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const timeSlot = e.target.value;
    setSelectedTimeSlot(timeSlot);
    
    // Update hourly rate when time slot changes
    if (timeSlot && selectedDate) {
      updateHourlyRate(selectedDate, timeSlot);
    }
  };
  
  const handleDurationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDuration(parseInt(e.target.value));
  };
  
  const updateHourlyRate = (date: string, timeSlot: string) => {
    const rate = getHourlyRate(date, timeSlot);
    setCurrentHourlyRate(rate);
  };
  
  const calculateEndTime = (): string => {
    if (!selectedTimeSlot) return '';
    
    const [hour, minute] = selectedTimeSlot.split(':').map(Number);
    const endHour = hour + duration;
    
    return `${endHour < 10 ? '0' + endHour : endHour}:${minute < 10 ? '0' + minute : minute}`;
  };
  
  const calculateTotalPrice = (): number => {
    if (!selectedTimeSlot || !selectedDate) return 0;
    
    return currentHourlyRate * duration;
  };
  
  const calculateTax = (): number => {
    return parseFloat((calculateTotalPrice() * 0.05).toFixed(2));
  };
  
  const calculateTotalWithTax = (): number => {
    return parseFloat((calculateTotalPrice() + calculateTax()).toFixed(2));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/login', { state: { redirect: `/booking?courtId=${selectedCourt?.id}` } });
      return;
    }
    
    if (!selectedCourt || !selectedDate || !selectedTimeSlot) {
      setError('Please fill in all required fields.');
      return;
    }
    
    const endTime = calculateEndTime();
    
    try {
      setLoading(true);
      const bookingData = {
        userId: user?.id || '',
        courtNumber: parseInt(selectedCourt.id, 10),
        date: selectedDate,
        startTime: selectedTimeSlot,
        endTime: endTime,
        price: calculateTotalPrice(),
        tax: calculateTax(),
        totalWithTax: calculateTotalWithTax(),
        courtName: selectedCourt.name,
        duration: duration
      };
      
      if (bookingId) {
        await updateBooking(bookingId, bookingData);
        navigate('/my-bookings');
      } else {
        const newBooking = await createBooking(bookingData);
        navigate('/booking-confirmation', { 
          state: { 
            bookingData: {
              ...bookingData,
              id: newBooking.id
            } 
          }
        });
      }
    } catch (err) {
      setError('Failed to process booking. Please try again.');
      setLoading(false);
    }
  };
  
  const isPeakTime = () => {
    if (!selectedDate) return false;
    
    const date = new Date(selectedDate);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6; // 0 = Sunday, 6 = Saturday
    
    if (isWeekend) return true;
    
    // For weekdays, check if the selected time is after 5 PM
    if (selectedTimeSlot) {
      const hour = parseInt(selectedTimeSlot.split(':')[0], 10);
      return hour >= 17;
    }
    
    return false;
  };
  
  const getPriceLabel = () => {
    return isPeakTime() ? 
      "$34/hr (Evening/Weekend Rate)" : 
      "$28/hr (Regular Rate)";
  };
  
  const generateTimeOptions = () => {
    const options = [];
    // Generate slots from 9 AM to 10 PM (last booking)
    for (let hour = 9; hour <= 22; hour++) {
      const formattedHour = hour < 10 ? `0${hour}` : `${hour}`;
      const timeValue = `${formattedHour}:00`;
      const isPeak = hour >= 17 || new Date(selectedDate).getDay() === 0 || new Date(selectedDate).getDay() === 6;
      const hourlyRate = isPeak ? 34 : 28;
      
      // Check if the time slot is available
      const isAvailable = !availableTimeSlots.length || 
        availableTimeSlots.some(slot => slot.startTime === timeValue && slot.isAvailable);
      
      // For the last slot, check if it's still valid with the selected duration
      const isValidWithDuration = hour + duration <= 23;
      
      options.push(
        <option 
          key={timeValue} 
          value={timeValue}
          disabled={!isAvailable || !isValidWithDuration}
        >
          {formattedHour}:00 - {formattedHour}:59 (${hourlyRate}/hr)
          {isPeak && " - Peak Hour"}
          {!isAvailable && " - Unavailable"}
        </option>
      );
    }
    return options;
  };
  
  return (
    <Card>
      <CardHeader>
        <h2 className="text-xl font-semibold">
          {isEdit ? 'Edit Booking Details' : 'Book Your Court'}
        </h2>
      </CardHeader>
      <CardBody>
        {error && (
          <div className="bg-red-50 p-4 rounded-md mb-4">
            <p className="text-red-700">{error}</p>
          </div>
        )}
        
        <form id="booking-form" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="court" className="block text-sm font-medium text-gray-700 mb-1">
                Select Court *
              </label>
              <select
                id="court"
                value={selectedCourt?.id || ''}
                onChange={handleCourtChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
              >
                <option value="">Select a court</option>
                {courts.map((court) => (
                  <option key={court.id} value={court.id}>
                    {court.name} - {getPriceLabel()}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                Select Date *
              </label>
              <input
                type="date"
                id="date"
                value={selectedDate}
                min={today}
                max={maxDate}
                onChange={handleDateChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                {isPeakTime() && !selectedTimeSlot ? 'Weekend rates apply: $34/hr' : ''}
              </p>
            </div>
            
            <div>
              <label htmlFor="time-slot" className="block text-sm font-medium text-gray-700 mb-1">
                Select Time Slot *
              </label>
              <select
                id="time-slot"
                value={selectedTimeSlot}
                onChange={handleTimeSlotChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
                disabled={loading || !selectedDate}
              >
                <option value="">Select a time slot</option>
                {generateTimeOptions()}
              </select>
              {availableTimeSlots.length > 0 && !availableTimeSlots.some(slot => slot.isAvailable) && (
                <p className="mt-1 text-sm text-red-600">
                  No available time slots for this date. Please select another date.
                </p>
              )}
            </div>
            
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
                Duration (hours) *
              </label>
              <select
                id="duration"
                value={duration}
                onChange={handleDurationChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
                disabled={!selectedTimeSlot}
              >
                <option value="1">1 hour</option>
                <option value="2">2 hours</option>
                <option value="3">3 hours</option>
                <option value="4">4 hours</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Note: The court closing time is 11:00 PM. Your booking cannot exceed closing time.
              </p>
            </div>
            
            {selectedTimeSlot && (
              <div className="bg-gray-50 p-4 rounded-md">
                <h3 className="font-medium text-gray-700 mb-2">Booking Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Court:</span>
                    <span>{selectedCourt?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span>{format(new Date(selectedDate), 'EEEE, MMMM d, yyyy')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span>{selectedTimeSlot} - {calculateEndTime()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rate:</span>
                    <span>${currentHourlyRate}/hr {isPeakTime() ? '(Peak Hours)' : '(Regular Hours)'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span>{duration} {duration === 1 ? 'hour' : 'hours'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${calculateTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (5%):</span>
                    <span>${calculateTax()}</span>
                  </div>
                  <div className="flex justify-between font-medium border-t border-gray-200 pt-2 mt-2">
                    <span>Total:</span>
                    <span>${calculateTotalWithTax()}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-3 border-t border-gray-200">
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-yellow-700">
                          <strong>Cancellation Policy:</strong> Bookings can only be modified or cancelled up to 48 hours before the reserved time. Changes or cancellations within 48 hours of the booking time are not permitted.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </form>
      </CardBody>
      <CardFooter>
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            * Required fields
          </p>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={loading}
            form="booking-form"
          >
            {loading ? 'Processing...' : isEdit ? 'Update Booking' : 'Book Now'}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default BookingForm; 