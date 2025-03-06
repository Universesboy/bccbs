import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { format } from 'date-fns';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Card, { CardBody, CardHeader, CardFooter } from '../components/common/Card';

interface BookingData {
  id: string;
  courtNumber: number;
  courtName: string;
  date: string;
  startTime: string;
  endTime: string;
  price: number;
  tax: number;
  totalWithTax: number;
  duration: number;
}

const BookingConfirmationPage: React.FC = () => {
  const location = useLocation();
  const [bookingData, setBookingData] = useState<BookingData | null>(null);

  useEffect(() => {
    // Get booking data from location state
    if (location.state && location.state.bookingData) {
      setBookingData(location.state.bookingData);
    }
  }, [location]);

  // Generate a booking ID for display purposes
  const bookingId = bookingData?.id || `BK-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto w-full">
        <Card>
          <CardHeader>
            <h1 className="text-2xl font-bold text-center text-green-600">Booking Confirmed!</h1>
          </CardHeader>
          
          <CardBody>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-gray-600">
                Your court booking has been successfully confirmed. A confirmation email has been sent to your registered email address.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h2 className="text-lg font-semibold mb-4">Booking Details</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Booking ID:</span>
                  <span>{bookingId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Court:</span>
                  <span>{bookingData?.courtName || 'Court A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Date:</span>
                  <span>
                    {bookingData?.date 
                      ? format(new Date(bookingData.date), 'EEEE, MMMM d, yyyy') 
                      : new Date().toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Time:</span>
                  <span>{bookingData?.startTime || '14:00'} - {bookingData?.endTime || '15:00'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Duration:</span>
                  <span>{bookingData?.duration || 1} hour{bookingData?.duration !== 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Rate:</span>
                  <span>${(bookingData?.price || 0) / (bookingData?.duration || 1)}/hr</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Subtotal:</span>
                  <span>${bookingData?.price || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Tax (5%):</span>
                  <span>${bookingData?.tax || 0}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-200 mt-2">
                  <span className="font-bold">Total Amount:</span>
                  <span className="font-bold text-primary">${bookingData?.totalWithTax || 0}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    Please arrive at least 15 minutes before your booking time. Cancellations must be made at least 24 hours in advance for a full refund.
                  </p>
                </div>
              </div>
            </div>
          </CardBody>
          
          <CardFooter className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/my-bookings">
              <Button variant="primary" fullWidth>
                View My Bookings
              </Button>
            </Link>
            <Link to="/booking">
              <Button variant="outline" fullWidth>
                Book Another Court
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </Layout>
  );
};

export default BookingConfirmationPage; 