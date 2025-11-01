import { useState, useEffect } from 'react';
import { getBusStops, selectBusAndStop, getStudentNotifications, markNotificationAsRead } from '../lib/bus-service';
import { BusRoute, Bus, BusStop, Notification } from '../types';
import { ArrowLeft, MapPin, Clock, AlertCircle, Bell, Check } from 'lucide-react';

interface BusTrackingProps {
  studentId: string;
  route: BusRoute;
  buses: Bus[];
  onBack: () => void;
}

export default function BusTracking({ studentId, route, buses, onBack }: BusTrackingProps) {
  const [stops, setStops] = useState<BusStop[]>([]);
  const [selectedBusId, setSelectedBusId] = useState<string>(buses[0]?.id || '');
  const [selectedStopId, setSelectedStopId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const selectedBus = buses.find((b) => b.id === selectedBusId);

  useEffect(() => {
    const fetchStops = async () => {
      setLoading(true);
      const { data, error: stopsError } = await getBusStops(route.id);

      if (stopsError) {
        setError(stopsError);
      } else {
        setStops(data || []);
        if (data && data.length > 0) {
          setSelectedStopId(data[0].id);
        }
      }
      setLoading(false);
    };

    const fetchNotifications = async () => {
      const { data } = await getStudentNotifications(studentId);
      setNotifications(data || []);
    };

    fetchStops();
    fetchNotifications();

    const notificationInterval = setInterval(fetchNotifications, 5000);
    return () => clearInterval(notificationInterval);
  }, [route.id, studentId]);

  const handleBookBus = async () => {
    if (!selectedBusId || !selectedStopId) {
      setError('Please select both a bus and a stop');
      return;
    }

    setLoading(true);
    const { error: bookError } = await selectBusAndStop(studentId, selectedBusId, selectedStopId);

    if (bookError) {
      setError(bookError);
    } else {
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingSuccess(false);
      }, 3000);
    }
    setLoading(false);
  };

  const handleNotificationRead = async (notificationId: string) => {
    await markNotificationAsRead(notificationId);
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
  };

  const calculateETA = (bus: Bus, selectedStop: BusStop | undefined) => {
    if (!selectedStop) return 'N/A';

    const distance = Math.sqrt(
      Math.pow(bus.current_latitude - selectedStop.latitude, 2) +
        Math.pow(bus.current_longitude - selectedStop.longitude, 2)
    );

    const estimatedMinutes = Math.ceil(distance * 111 * 0.5);
    return estimatedMinutes + bus.delay_minutes;
  };

  const selectedStop = stops.find((s) => s.id === selectedStopId);
  const eta = calculateETA(selectedBus || buses[0], selectedStop);

  if (loading && stops.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading tracking details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="sticky top-0 bg-white shadow-md z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 font-semibold hover:bg-gray-100 rounded-lg transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Routes
          </button>

          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <Bell className="w-6 h-6" />
              {notifications.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications.length}
                </span>
              )}
            </button>

            {showNotifications && notifications.length > 0 && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-20 max-h-96 overflow-y-auto">
                <div className="bg-red-50 border-b border-red-200 p-4">
                  <h3 className="font-bold text-gray-900">Updates & Delays</h3>
                </div>
                <div className="space-y-2 p-4">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex justify-between items-start gap-2">
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{notif.notification_type}</p>
                        <p className="text-gray-700 text-sm">{notif.message}</p>
                      </div>
                      <button
                        onClick={() => handleNotificationRead(notif.id)}
                        className="text-green-600 hover:bg-green-100 p-1 rounded"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{route.route_name}</h1>
          <p className="text-gray-600">Route {route.route_number}</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {bookingSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg mb-6 flex items-center gap-2">
            <Check className="w-5 h-5" />
            Bus booked successfully! You'll receive updates about your bus.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Live Bus Tracking</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {buses.map((bus) => (
                  <button
                    key={bus.id}
                    onClick={() => setSelectedBusId(bus.id)}
                    className={`p-4 rounded-lg border-2 transition ${
                      selectedBusId === bus.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="text-left">
                      <p className="font-bold text-lg text-gray-900">{bus.bus_number}</p>
                      <p className="text-sm text-gray-600">
                        Lat: {bus.current_latitude.toFixed(4)}, Lon: {bus.current_longitude.toFixed(4)}
                      </p>
                      {bus.delay_minutes > 0 && (
                        <p className="text-sm text-red-600 font-semibold mt-2">
                          {bus.delay_minutes} min delay
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {selectedBus && (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                  <h3 className="font-bold text-gray-900 mb-4">Selected Bus: {selectedBus.bus_number}</h3>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-gray-600 text-sm">Current Latitude</p>
                      <p className="text-xl font-bold text-gray-900">{selectedBus.current_latitude.toFixed(6)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Current Longitude</p>
                      <p className="text-xl font-bold text-gray-900">{selectedBus.current_longitude.toFixed(6)}</p>
                    </div>
                  </div>

                  {selectedBus.delay_minutes > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <div>
                        <p className="font-semibold text-red-900">Delay Alert</p>
                        <p className="text-red-700">{selectedBus.delay_minutes} minutes behind schedule</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Select Your Stop</h2>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {stops.map((stop, index) => (
                  <button
                    key={stop.id}
                    onClick={() => setSelectedStopId(stop.id)}
                    className={`w-full p-4 rounded-lg border-2 transition text-left flex items-start gap-4 ${
                      selectedStopId === stop.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        selectedStopId === stop.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}>
                        {stop.stop_order}
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{stop.stop_name}</p>
                      <p className="text-sm text-gray-600">
                        Coords: {stop.latitude.toFixed(4)}, {stop.longitude.toFixed(4)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Summary</h2>

              <div className="space-y-4">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Selected Bus</p>
                  <p className="font-bold text-lg text-gray-900">{selectedBus?.bus_number || 'None'}</p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm mb-1">Your Stop</p>
                  <p className="font-bold text-lg text-gray-900">{selectedStop?.stop_name || 'Select a stop'}</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="w-5 h-5 text-green-600" />
                    <span className="text-gray-600 text-sm font-semibold">Estimated Arrival</span>
                  </div>
                  <p className="text-4xl font-bold text-green-700">{eta}</p>
                  <p className="text-sm text-green-600">minutes from now</p>
                </div>

                <button
                  onClick={handleBookBus}
                  disabled={!selectedBusId || !selectedStopId || loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Booking...' : 'Confirm Booking'}
                </button>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                Real-time Updates
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                Your bus location and estimated arrival time update every minute.
              </p>
              <p className="text-gray-700 text-sm">
                You'll receive notifications for delays, route changes, and when your bus is approaching your stop.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
