import React, { useEffect, useState } from 'react';
// import { useAuth } from '../context/AuthContext';
import { Locker } from '../types';
import { Lock, MapPin, Clock, Plus } from 'lucide-react';
import api from '../services/api';

const Lockers: React.FC = () => {

  const [lockers, setLockers] = useState<Locker[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocker, setSelectedLocker] = useState<Locker | null>(null);
  const [showReserveModal, setShowReserveModal] = useState(false);
  const [reserveDate, setReserveDate] = useState('');
  const [reserveTime, setReserveTime] = useState('');
  const [reserving, setReserving] = useState(false);

  useEffect(() => {
    fetchLockers();
  }, []);

  const fetchLockers = async () => {
    try {
      const response = await api.get('/lockers/');
      setLockers(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching lockers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReserve = (locker: Locker) => {
    if (locker.status !== 'available') return;
    setSelectedLocker(locker);
    setShowReserveModal(true);
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setReserveDate(tomorrow.toISOString().split('T')[0]);
    setReserveTime('12:00');
  };

  const submitReservation = async () => {
    if (!selectedLocker || !reserveDate || !reserveTime) return;

    setReserving(true);
    try {
      const reservedUntil = new Date(`${reserveDate}T${reserveTime}`);
      
      await api.post('/reservations/', {
        locker: selectedLocker.id,
        reserved_until: reservedUntil.toISOString(),
      });

      setShowReserveModal(false);
      setSelectedLocker(null);
      fetchLockers(); 
      alert('Locker reserved successfully!');
    } catch (error: any) {
      alert(`Error: ${error.response?.data?.detail || 'Failed to reserve locker'}`);
    } finally {
      setReserving(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'reserved':
        return 'bg-yellow-100 text-yellow-800';
      case 'maintenance':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <Lock className="h-5 w-5 text-green-600" />;
      case 'reserved':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'maintenance':
        return <Lock className="h-5 w-5 text-red-600" />;
      default:
        return <Lock className="h-5 w-5 text-gray-600" />;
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Smart Lockers</h1>
          <p className="mt-2 text-gray-600">
            Browse and reserve available lockers
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lockers.map((locker) => (
          <div
            key={locker.id}
            className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  {getStatusIcon(locker.status)}
                  <h3 className="ml-2 text-lg font-medium text-gray-900">
                    {locker.locker_number}
                  </h3>
                </div>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                    locker.status
                  )}`}
                >
                  {locker.status}
                </span>
              </div>

              <div className="flex items-center text-sm text-gray-600 mb-4">
                <MapPin className="h-4 w-4 mr-1" />
                {locker.location}
              </div>

              {locker.status === 'available' ? (
                <button
                  onClick={() => handleReserve(locker)}
                  className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Reserve Locker
                </button>
              ) : (
                <button
                  disabled
                  className="w-full bg-gray-300 text-gray-500 px-4 py-2 rounded-md cursor-not-allowed"
                >
                  {locker.status === 'reserved' ? 'Reserved' : 'Under Maintenance'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Reserve Modal */}
      {showReserveModal && selectedLocker && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Reserve Locker {selectedLocker.locker_number}
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Reserve Until Date
                  </label>
                  <input
                    type="date"
                    value={reserveDate}
                    onChange={(e) => setReserveDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Reserve Until Time
                  </label>
                  <input
                    type="time"
                    value={reserveTime}
                    onChange={(e) => setReserveTime(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowReserveModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={submitReservation}
                  disabled={reserving}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors duration-200 disabled:opacity-50"
                >
                  {reserving ? 'Reserving...' : 'Reserve'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Lockers;