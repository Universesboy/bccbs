# Badminton Club Court Booking System

A modern, responsive web application for booking badminton courts. This system allows users to view available courts, book time slots, and manage their bookings.

## Features

- **User Authentication**: Sign up, login, and user profile management
- **Court Browsing**: View all available courts with details and images
- **Booking System**: Book courts by selecting date, time, and duration
- **Real-time Availability**: See which time slots are available for booking
- **Booking Management**: View, modify, and cancel your bookings
- **Admin Panel**: For staff to manage courts and bookings (coming soon)

## Technology Stack

- **Frontend**: React.js with TypeScript
- **Styling**: Tailwind CSS for responsive design
- **Routing**: React Router for navigation
- **State Management**: React Context API
- **Date Handling**: date-fns for date manipulation
- **HTTP Requests**: Axios for API communication (for future backend integration)

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/badminton-court-booking.git
   cd badminton-court-booking
   ```

2. Install dependencies:
   ```
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```
   npm start
   # or
   yarn start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── auth/         # Authentication related components
│   ├── booking/      # Booking related components
│   ├── common/       # Common UI components (Button, Card, etc.)
│   ├── courts/       # Court listing and details components
│   └── layout/       # Layout components (Navbar, Footer, etc.)
├── context/          # React Context for state management
├── hooks/            # Custom React hooks
├── pages/            # Page components
├── services/         # Service functions for API calls
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## Current Status

This project is currently in development. The frontend UI is functional with mock data. Backend integration will be added in future updates.

## Future Enhancements

- Backend API integration
- User registration
- Payment processing
- Email notifications
- Admin dashboard
- Mobile app version

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Icons from Heroicons
- Images from Unsplash
