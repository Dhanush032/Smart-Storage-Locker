import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Locker, Reservation } from '../types';
import { Lock, Calendar, Users, MapPin } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, token } = useAuth();
  const [stats, setStats] = useState({
    totalLockers: 0,
    availableLockers: 0,
    myReservations: 0,
    totalUsers: 0
  });
  const [recentReservations, setRecentReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch lockers
      const lockersResponse = await fetch('/api/lockers', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const lockers: Locker[] = await lockersResponse.json();

      // Fetch reservations
      const reservationsResponse = await fetch('/api/reservations', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const reservations: Reservation[] = await reservationsResponse.json();

      setStats({
        totalLockers: lockers.length,
        availableLockers: lockers.filter(l => l.status === 'available').length,
        myReservations: reservations.filter(r => r.status === 'active').length,
        totalUsers: user?.role === 'admin' ? 25 : 0 // Mock data for admin
      });

      setRecentReservations(reservations.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Lockers',
      value: stats.totalLockers,
      icon: Lock,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Available Lockers',
      value: stats.availableLockers,
      icon: Lock,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: user?.role === 'admin' ? 'Total Users' : 'My Reservations',
      value: user?.role === 'admin' ? stats.totalUsers : stats.myReservations,
      icon: user?.role === 'admin' ? Users : Calendar,
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    },
    {
      title: 'Active Reservations',
      value: stats.myReservations,
      icon: Calendar,
      color: 'bg-orange-500',
      textColor: 'text-orange-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="mt-2 text-gray-600">
          Here's an overview of your locker management system.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white overflow-hidden shadow rounded-lg transition-transform duration-200 hover:scale-105"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className={`p-3 rounded-md ${stat.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.title}
                      </dt>
                      <dd className={`text-2xl font-bold ${stat.textColor}`}>
                        {stat.value}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Reservations */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Recent Reservations</h2>
        </div>
        <div className="p-6">
          {recentReservations.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No reservations found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {recentReservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Lock className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {reservation.lockers?.locker_number || 'N/A'}
                      </p>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="h-4 w-4 mr-1" />
                        {reservation.lockers?.location || 'N/A'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      Until {new Date(reservation.reserved_until).toLocaleDateString()}
                    </p>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        reservation.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {reservation.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;