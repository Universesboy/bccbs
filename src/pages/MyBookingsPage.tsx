import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { BookingType } from '../types';
import { getMyBookings, cancelBooking } from '../services/bookingService';
import { format } from 'date-fns';

const MyBookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<BookingType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/my-bookings' } });
      return;
    }

    // Fetch bookings
    const loadBookings = async () => {
      try {
        setLoading(true);
        const data = await getMyBookings();
        setBookings(data);
        setError(null);
      } catch (err) {
        setError('Failed to load your bookings. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, [isAuthenticated, navigate]);

  const handleCancelBooking = async (bookingId: string) => {
    if (window.confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
      try {
        await cancelBooking(bookingId);
        // Update the booking status in the state
        setBookings(bookings.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'cancelled' } 
            : booking
        ));
      } catch (err) {
        setError('Failed to cancel booking. Please try again later.');
        console.error(err);
      }
    }
  };

  const handleEditBooking = (bookingId: string) => {
    navigate(`/booking?edit=${bookingId}`);
  };

  const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const isUpcoming = (date: string) => {
    return new Date(date) > new Date();
  };

  const isPastBooking = (date: string) => {
    return new Date(date) < new Date();
  };

  // Check if booking is within 48 hours to determine if it can be modified/canceled
  const isWithin48Hours = (date: string, startTime: string) => {
    const bookingDateTime = new Date(`${date}T${startTime}`);
    const now = new Date();
    const diffInHours = (bookingDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);
    return diffInHours < 48;
  };

  const renderBookingsList = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="bg-red-50 p-4 rounded-md mb-4">
          <p className="text-red-700">{error}</p>
        </div>
      );
    }

    if (bookings.length === 0) {
      return (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No Bookings Found</h3>
          <p className="text-gray-600 mb-6">You don't have any bookings yet. Ready to reserve a court?</p>
          <Button 
            variant="primary" 
            size="lg" 
            onClick={() => navigate('/booking')}
          >
            Book a Court Now
          </Button>
        </div>
      );
    }

    // Separate upcoming and past bookings
    const upcomingBookings = bookings.filter(booking => isUpcoming(booking.date));
    const pastBookings = bookings.filter(booking => isPastBooking(booking.date));

    return (
      <div className="space-y-8">
        {upcomingBookings.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-4">Upcoming Bookings</h3>
            <div className="space-y-4">
              {upcomingBookings.map((booking) => {
                // Check if booking is within 48 hours
                const within48Hours = isWithin48Hours(booking.date, booking.startTime);
                // Only show action buttons if the booking is not cancelled
                const canModify = booking.status !== 'cancelled' && !within48Hours;
                
                return (
                <div key={booking.id} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-semibold mb-2">Court {booking.courtNumber}</h4>
                        <div className="space-y-2">
                          <div className="flex items-center text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>{format(new Date(booking.date), 'EEEE, MMMM d, yyyy')}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{booking.startTime} - {booking.endTime}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>${booking.price}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                  <div className="px-6 py-3 bg-gray-50 flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      Booking ID: {booking.id.substring(0, 8)}
                    </div>
                    <div className="flex gap-2">
                      {booking.status !== 'cancelled' && (
                        <>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-sm"
                            onClick={() => handleEditBooking(booking.id)}
                            disabled={within48Hours}
                            title={within48Hours ? 
                              "Bookings cannot be modified within 48 hours of start time" : 
                              "Modify booking details"}
                          >
                            Edit
                          </Button>
                          <Button 
                            variant="danger" 
                            size="sm" 
                            className="text-sm"
                            onClick={() => handleCancelBooking(booking.id)}
                            disabled={within48Hours}
                            title={within48Hours ? 
                              "Bookings cannot be cancelled within 48 hours of start time" : 
                              "Cancel booking"}
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                      {booking.status === 'cancelled' && (
                        <span className="text-sm text-gray-500 italic">Cancelled</span>
                      )}
                    </div>
                  </div>
                  {within48Hours && booking.status !== 'cancelled' && (
                    <div className="bg-yellow-50 px-6 py-2 text-xs text-yellow-700">
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>This booking cannot be modified or cancelled as it's within 48 hours of start time</span>
                      </div>
                    </div>
                  )}
                </div>
              )})}
            </div>
          </div>
        )}

        {pastBookings.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-4">Past Bookings</h3>
            <div className="space-y-4">
              {pastBookings.map((booking) => (
                <div key={booking.id} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden opacity-75">
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-semibold mb-2">Court {booking.courtNumber}</h4>
                        <div className="space-y-2">
                          <div className="flex items-center text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>{format(new Date(booking.date), 'EEEE, MMMM d, yyyy')}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{booking.startTime} - {booking.endTime}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                  <div className="px-6 py-3 bg-gray-50 flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      Booking ID: {booking.id.substring(0, 8)}
                    </div>
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      className="text-sm"
                      onClick={() => navigate('/booking')}
                    >
                      Book Again
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
            <p className="mt-2 text-gray-600">View and manage your court reservations</p>
          </div>
          <Button 
            variant="primary" 
            size="lg" 
            className="mt-4 md:mt-0"
            onClick={() => navigate('/booking')}
          >
            Book New Court
          </Button>
        </div>
        
        {renderBookingsList()}
      </div>
    </Layout>
  );
};

export default MyBookingsPage; 