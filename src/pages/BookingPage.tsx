import React from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import BookingForm from '../components/booking/BookingForm';

const BookingPage: React.FC = () => {
  const location = useLocation();
  const { id } = useParams<{ id?: string }>();
  const queryParams = new URLSearchParams(location.search);
  const courtId = queryParams.get('courtId');
  const editBookingId = queryParams.get('edit');
  
  // Determine if in edit mode (either from path param or query param)
  const bookingId = id || editBookingId || undefined;
  const isEditMode = !!bookingId;
  
  return (
    <Layout>
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {isEditMode ? 'Modify Your Booking' : 'Book a Court'}
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {isEditMode 
                ? 'Update the details of your booking below. You can change the date, time, or duration as needed.' 
                : 'Reserve your preferred badminton court by selecting the date, time, and duration. Our online booking system makes it easy to find and book available courts.'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <BookingForm preselectedCourtId={courtId || undefined} bookingId={bookingId} />
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Hours of Operation Card */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold border-b border-gray-200 pb-3 mb-4">Hours of Operation</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Monday - Sunday:</span>
                    <span>9:00 AM - 11:00 PM</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Last booking starts at 10:00 PM. Our facilities are open every day including weekends and most holidays.
                  </p>
                </div>
              </div>
              
              {/* Court Pricing Card */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold border-b border-gray-200 pb-3 mb-4">Court Pricing</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Weekdays before 5 PM:</span>
                      <span className="font-bold text-primary-dark">$28/hr</span>
                    </div>
                    <p className="text-sm text-gray-600">Not including statutory holidays</p>
                  </div>
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Weekdays after 5 PM:</span>
                      <span className="font-bold text-primary-dark">$34/hr</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Weekends & Holidays:</span>
                      <span className="font-bold text-primary-dark">$34/hr</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Shoe Policy Card */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold border-b border-gray-200 pb-3 mb-4">Court Shoe Policy</h2>
                <p className="text-sm text-gray-700 mb-3">
                  Only indoor non-marking court shoes or athletic shoes with completely white and clean soles are allowed on the court.
                </p>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-2">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-yellow-700">
                        Shoes are available for rent for $2 or can be purchased from our pro-shop.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookingPage; 