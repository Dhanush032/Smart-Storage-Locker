import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Reservation } from '../types';
import { Calendar, Lock, MapPin, Clock, X } from 'lucide-react';
import { format } from 'date-fns';
import api from '../services/api';

const Reservations: React.FC = () => {
  const { user } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const response = await api.get('/reservations/');
      setReservations(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching reservations:', error);
    } finally {
      setLoading(false);
    }
  };

  const releaseReservation = async (reservationId: string) => {
    if (!confirm('Are you sure you want to release this reservation?')) return;

    try {
      await api.put(`/reservations/${reservationId}/release/`);
      fetchReservations();
      alert('Reservation released successfully!');
    } catch (error: any) {
      alert(`Error: ${error.response?.data?.detail || 'Failed to release reservation'}`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'released':
        return 'bg-gray-100 text-gray-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {user?.role === 'admin' ? 'All Reservations' : 'My Reservations'}
        </h1>
        <p className="mt-2 text-gray-600">
          {user?.role === 'admin' 
            ? 'Manage all locker reservations in the system'
            : 'View and manage your locker reservations'
          }
        </p>
      </div>

      {reservations.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No reservations found</h3>
          <p className="text-gray-500">
            {user?.role === 'admin' 
              ? 'No reservations have been made yet.'
              : "You haven't made any reservations yet."
            }
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {reservations.map((reservation) => (
            <div
              key={reservation.id}
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200"
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <Lock className="h-5 w-5 text-blue-600 mr-2" />
                      <h3 className="text-lg font-semibold text-gray-900">
                        {reservation.locker?.locker_number || reservation.locker_number}
                      </h3>
                      <span
                        className={`ml-3 inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                          reservation.status
                        )}`}
                      >
                        {reservation.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {reservation.locker?.location || reservation.locker_location}
                      </div>
                      
                      {user?.role === 'admin' && (
                        <div className="flex items-center">
                          <span className="font-medium mr-2">User:</span>
                          {reservation.user?.name || reservation.user_name} 
                          ({reservation.user?.email || reservation.user_email})
                        </div>
                      )}
                      
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        Reserved until: {format(new Date(reservation.reserved_until), 'PPpp')}
                      </div>
                      
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Created: {format(new Date(reservation.created_at), 'PPpp')}
                      </div>
                    </div>
                  </div>
                  
                  {reservation.status === 'active' && (
                    <button
                      onClick={() => releaseReservation(reservation.id)}
                      className="ml-4 inline-flex items-center px-3 py-2 text-sm font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors duration-200"
                    >
                      <X className="h-4 w-4 mr-1" />
                      Release
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reservations;