export interface Student {
  id: string;
  usn: string;
  email: string;
  full_name: string;
  created_at: string;
}

export interface BusRoute {
  id: string;
  route_number: string;
  route_name: string;
  description: string;
  total_stops: number;
}

export interface BusStop {
  id: string;
  route_id: string;
  stop_name: string;
  stop_order: number;
  latitude: number;
  longitude: number;
}

export interface Bus {
  id: string;
  route_id: string;
  bus_number: string;
  current_latitude: number;
  current_longitude: number;
  current_stop_id: string | null;
  delay_minutes: number;
  is_active: boolean;
  last_updated: string;
}

export interface Notification {
  id: string;
  student_id: string;
  bus_id: string;
  notification_type: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface StudentRoutePreference {
  id: string;
  student_id: string;
  bus_id: string;
  selected_stop_id: string;
}
