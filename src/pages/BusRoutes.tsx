import { useState, useEffect } from 'react';
import { getBusRoutes, getBusesForRoute } from '../lib/bus-service';
import { BusRoute, Bus } from '../types';
import { LogOut, MapPin, Users, Zap } from 'lucide-react';

interface BusRoutesProps {
  studentId: string;
  onRouteSelect: (route: BusRoute, buses: Bus[]) => void;
  onLogout: () => void;
}

export default function BusRoutes({ studentId, onRouteSelect, onLogout }: BusRoutesProps) {
  const [routes, setRoutes] = useState<BusRoute[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRoutes = async () => {
      setLoading(true);
      const { data, error: routeError } = await getBusRoutes();

      if (routeError) {
        setError(routeError);
      } else {
        setRoutes(data || []);
      }
      setLoading(false);
    };

    fetchRoutes();
  }, []);

  const handleRouteClick = async (route: BusRoute) => {
    const { data: buses, error: busError } = await getBusesForRoute(route.id);

    if (busError) {
      setError(busError);
      return;
    }

    if (buses && buses.length > 0) {
      onRouteSelect(route, buses);
    } else {
      setError('No buses available for this route');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading bus routes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="sticky top-0 bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Bus Routes</h1>
            <p className="text-gray-600">Select a route to track your bus</p>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-6 py-2.5 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {routes.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No routes available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {routes.map((route) => (
              <button
                key={route.id}
                onClick={() => handleRouteClick(route)}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:scale-105 overflow-hidden"
              >
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                  <div className="flex items-start justify-between">
                    <div className="text-left">
                      <div className="text-5xl font-bold opacity-20 mb-2">{route.route_number}</div>
                      <h3 className="text-2xl font-bold">{route.route_name}</h3>
                    </div>
                    <Zap className="w-8 h-8 opacity-50" />
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-gray-600">{route.description}</p>

                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold">{route.total_stops} Stops</span>
                  </div>

                  <div className="pt-4 border-t">
                    <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                      View Details →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
