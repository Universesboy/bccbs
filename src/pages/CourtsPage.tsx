import React from 'react';
import Layout from '../components/layout/Layout';
import CourtList from '../components/courts/CourtList';

const CourtsPage: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="text-3xl font-bold mb-8">Our Badminton Courts</h1>
        <p className="text-gray-600 mb-8">
          Browse our selection of high-quality badminton courts. Whether you're looking for casual play
          or professional practice, we have the perfect court for you. Select a court to view more details
          or book directly.
        </p>
        
        <CourtList />
      </div>
    </Layout>
  );
};

export default CourtsPage; 