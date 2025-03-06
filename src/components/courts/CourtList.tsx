import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Court } from '../../types';
import { getCourts } from '../../services/courtService';
import Card, { CardBody, CardFooter } from '../common/Card';
import Button from '../common/Button';

const CourtList: React.FC = () => {
  const [courts, setCourts] = useState<Court[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchCourts = async () => {
      try {
        const data = await getCourts();
        setCourts(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load courts. Please try again later.');
        setLoading(false);
      }
    };
    
    fetchCourts();
  }, []);
  
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <span className="block sm:inline">{error}</span>
      </div>
    );
  }
  
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Available Courts</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courts.map((court) => (
          <Card key={court.id} hover className="h-full flex flex-col">
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={court.imageUrl || 'https://via.placeholder.com/640x360?text=No+Image'}
                alt={court.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <CardBody className="flex-grow">
              <h3 className="text-xl font-semibold">{court.name}</h3>
              <p className="text-gray-600 text-sm mt-1">
                {court.type.charAt(0).toUpperCase() + court.type.slice(1)} Court
              </p>
              <p className="mt-3 text-gray-700">{court.description}</p>
              <p className="mt-3 font-semibold text-primary">${court.hourlyRate}/hour</p>
            </CardBody>
            
            <CardFooter className="flex justify-between items-center">
              <Link to={`/courts/${court.id}`}>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </Link>
              
              <Link to={`/booking?courtId=${court.id}`}>
                <Button variant="primary" size="sm">
                  Book Now
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {courts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No courts available at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default CourtList; 