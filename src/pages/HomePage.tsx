import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';

const HomePage: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section - Enhanced with parallax effect and better visuals */}
      <section className="relative bg-cover bg-center h-[600px]" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80")', 
          backgroundAttachment: 'fixed' 
        }}>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 to-primary/80"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg">
              Premier Badminton Court Experience
            </h1>
            <p className="text-white text-lg md:text-xl max-w-3xl mx-auto mb-10 drop-shadow-md">
              Book your preferred badminton court online with our easy-to-use platform. 
              Professional-grade courts, exceptional lighting, and outstanding service.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/courts">
                <Button variant="secondary" size="lg" className="text-lg px-8 py-3 shadow-lg hover:shadow-xl transition-all">
                  Explore Courts
                </Button>
              </Link>
              <Link to="/booking">
                <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-white shadow-lg hover:shadow-xl transition-all">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Hours & Pricing Section - New section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-2">Hours & Pricing</h2>
          <p className="text-gray-600 text-center mb-12">Affordable rates with flexible hours to fit your schedule</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Hours of Operation */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold">Hours of Operation</h3>
              </div>
              <div className="space-y-3">
                <p className="text-lg font-medium">7 Days a Week</p>
                <p className="text-xl">9:00 AM - 11:00 PM</p>
                <div className="h-px bg-gray-200 my-4"></div>
                <p className="text-sm text-gray-600">
                  Our facilities are open every day including weekends and most holidays.
                  Last booking starts at 10:00 PM.
                </p>
              </div>
            </div>
            
            {/* Pricing */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold">Court Pricing</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-lg font-medium">Weekdays before 5 PM</p>
                  <p className="text-xl font-bold text-primary-dark">$28 <span className="text-base font-normal text-gray-600">per hour</span></p>
                  <p className="text-sm text-gray-600">Not including statutory holidays</p>
                </div>
                <div>
                  <p className="text-lg font-medium">Weekdays after 5 PM, Weekends & Holidays</p>
                  <p className="text-xl font-bold text-primary-dark">$34 <span className="text-base font-normal text-gray-600">per hour</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Shoe Policy Section - New section */}
      <section className="py-14 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-3xl font-bold text-center mb-10">Court Shoe Policy</h2>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-start mb-6">
                  <div className="bg-primary-light p-3 rounded-full mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Approved Footwear</h3>
                    <p className="text-gray-600">
                      Only indoor non-marking court shoes or athletic shoes with completely white and clean soles are allowed on the court.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start mb-6">
                  <div className="bg-primary-light p-3 rounded-full mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Why It Matters</h3>
                    <p className="text-gray-600">
                      Badminton specific court shoes are designed to give maximum support and minimize impact as players move around the court. 
                      Wearing proper shoes lowers the chances of acute and chronic injury.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary-light p-3 rounded-full mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Court Maintenance</h3>
                    <p className="text-gray-600">
                      Changing into clean footwear helps keep our courts in top condition so that our staff can spend more time serving you.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/3 text-center">
                <div className="bg-primary-light p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3">Need Proper Shoes?</h3>
                  <p className="mb-4">Shoes are available for rent for $2 or can be purchased from our Yonex exclusive pro-shop.</p>
                  <Link to="/pro-shop">
                    <Button variant="primary" size="md" className="w-full">
                      Visit Pro Shop
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section - Enhanced with better design */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-3">Why Choose Our Badminton Courts?</h2>
          <p className="text-gray-600 text-center mb-12">Experience the difference with our professional facilities</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Convenient Booking</h3>
              <p className="text-gray-600">
                Book your court anytime, anywhere with our easy-to-use online booking system.
                No phone calls needed - just a few clicks!
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Premium Facilities</h3>
              <p className="text-gray-600">
                Enjoy playing on our high-quality courts with professional flooring, 
                excellent lighting, and climate control for your comfort.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Membership Benefits</h3>
              <p className="text-gray-600">
                Join our membership program for exclusive discounts, priority bookings, 
                and special events throughout the year.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Gallery Section - New section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-3">Our Facilities</h2>
          <p className="text-gray-600 text-center mb-12">Take a look at our world-class badminton courts</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="overflow-hidden rounded-lg shadow-md h-64">
              <img 
                src="https://images.unsplash.com/photo-1626224583764-f87db24ac4e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Badminton Court" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg shadow-md h-64">
              <img 
                src="https://images.unsplash.com/photo-1613918431747-c94127682ef1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Badminton Match" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg shadow-md h-64">
              <img 
                src="https://images.unsplash.com/photo-1592595257014-4df75bf52798?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Badminton Racket and Shuttlecock" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section - Enhanced with better design */}
      <section className="py-16 bg-gradient-to-r from-primary-dark to-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Book Your Court?</h2>
          <p className="text-white text-lg max-w-3xl mx-auto mb-8">
            Sign up now to start booking your preferred courts and get access to exclusive offers and promotions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register">
              <Button variant="secondary" size="lg" className="bg-white text-primary-dark font-semibold hover:bg-gray-100 shadow-lg">
                Sign Up Now
              </Button>
            </Link>
            <Link to="/booking">
              <Button variant="outline" size="lg" className="bg-transparent text-white border-white font-semibold hover:bg-white/10 shadow-lg">
                Book a Court
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage; 