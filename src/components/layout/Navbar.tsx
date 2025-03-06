import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Track scroll position to add shadow effect when scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Function to determine if a link is active
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className={`bg-gray-100 text-black transition-all duration-300 ${
      scrolled ? 'shadow-lg' : 'border-b border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center group">
              <svg 
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 mr-2 transform group-hover:scale-110 transition-transform text-primary"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              <span className="font-bold text-xl transition-colors text-black group-hover:text-primary">Badminton Club</span>
            </Link>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link 
                  to="/courts" 
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/courts') 
                      ? 'bg-primary text-black font-bold' 
                      : 'text-black hover:bg-primary-light hover:text-gray-900'
                  }`}
                >
                  Courts
                </Link>
                <Link 
                  to="/booking" 
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/booking') 
                      ? 'bg-primary text-black font-bold' 
                      : 'text-black hover:bg-primary-light hover:text-gray-900'
                  }`}
                >
                  Book a Court
                </Link>
                {isAuthenticated && (
                  <Link 
                    to="/my-bookings" 
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive('/my-bookings') 
                        ? 'bg-primary text-black font-bold' 
                        : 'text-black hover:bg-primary-light hover:text-gray-900'
                    }`}
                  >
                    My Bookings
                  </Link>
                )}
                {user?.role === 'admin' && (
                  <Link 
                    to="/admin" 
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive('/admin') 
                        ? 'bg-primary text-black font-bold' 
                        : 'text-black hover:bg-primary-light hover:text-gray-900'
                    }`}
                  >
                    Admin
                  </Link>
                )}
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              {isAuthenticated ? (
                <div className="flex items-center">
                  <span className="mr-4 text-sm font-medium text-black">Welcome, {user?.name}</span>
                  <button
                    onClick={logout}
                    className="px-3 py-2 rounded-md text-sm font-medium bg-red-600 hover:bg-red-700 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex space-x-4">
                  <Link to="/login" className="px-3 py-2 rounded-md text-sm font-medium bg-primary hover:bg-primary-light hover:text-gray-900 transition-colors">
                    Login
                  </Link>
                  <Link to="/register" className="px-3 py-2 rounded-md text-sm font-medium bg-secondary hover:bg-secondary-light hover:text-gray-900 transition-colors">
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-black hover:text-gray-900 hover:bg-primary-light focus:outline-none transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden absolute bg-gray-100 w-full shadow-lg z-50 transition-all duration-300 ease-in-out`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link
            to="/courts"
            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
              isActive('/courts') 
                ? 'bg-primary text-black font-bold' 
                : 'text-black hover:bg-primary-light hover:text-gray-900'
            }`}
          >
            Courts
          </Link>
          <Link
            to="/booking"
            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
              isActive('/booking') 
                ? 'bg-primary text-black font-bold' 
                : 'text-black hover:bg-primary-light hover:text-gray-900'
            }`}
          >
            Book a Court
          </Link>
          {isAuthenticated && (
            <Link
              to="/my-bookings"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/my-bookings') 
                  ? 'bg-primary text-black font-bold' 
                  : 'text-black hover:bg-primary-light hover:text-gray-900'
              }`}
            >
              My Bookings
            </Link>
          )}
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/admin') 
                  ? 'bg-primary text-black font-bold' 
                  : 'text-black hover:bg-primary-light hover:text-gray-900'
              }`}
            >
              Admin
            </Link>
          )}
        </div>
        <div className="pt-4 pb-3 border-t border-gray-200">
          {isAuthenticated ? (
            <div className="flex items-center px-5">
              <div className="flex-shrink-0">
                <span className="text-sm font-medium text-black">Welcome, {user?.name}</span>
              </div>
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="ml-auto bg-red-600 px-3 py-1 rounded-md text-sm font-medium text-white hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col space-y-2 px-5 pb-4">
              <Link
                to="/login"
                className="block px-3 py-2 rounded-md text-center text-sm font-medium bg-primary hover:bg-primary-light hover:text-gray-900 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block px-3 py-2 rounded-md text-center text-sm font-medium bg-secondary hover:bg-secondary-light hover:text-gray-900 transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 