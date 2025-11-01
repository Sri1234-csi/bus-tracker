import { supabase } from './supabase';
import { BusRoute, BusStop, Bus, StudentRoutePreference, Notification } from '../types';

export async function getBusRoutes(): Promise<{ data: BusRoute[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from('bus_routes')
      .select('*')
      .order('route_number');

    if (error) throw error;
    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}

export async function getBusStops(routeId: string): Promise<{ data: BusStop[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from('bus_stops')
      .select('*')
      .eq('route_id', routeId)
      .order('stop_order');

    if (error) throw error;
    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}

export async function getBusesForRoute(routeId: string): Promise<{ data: Bus[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from('buses')
      .select('*')
      .eq('route_id', routeId)
      .eq('is_active', true);

    if (error) throw error;
    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}

export async function getBusDetails(busId: string): Promise<{ data: Bus | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from('buses')
      .select('*')
      .eq('id', busId)
      .maybeSingle();

    if (error) throw error;
    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}

export async function selectBusAndStop(
  studentId: string,
  busId: string,
  stopId: string
): Promise<{ data: any; error: any }> {
  try {
    const { error: deleteError } = await supabase
      .from('student_route_preferences')
      .delete()
      .eq('student_id', studentId);

    if (deleteError) throw deleteError;

    const { data, error } = await supabase
      .from('student_route_preferences')
      .insert({
        student_id: studentId,
        bus_id: busId,
        selected_stop_id: stopId,
      });

    if (error) throw error;
    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}

export async function getStudentRoutePreference(
  studentId: string
): Promise<{ data: StudentRoutePreference | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from('student_route_preferences')
      .select('*')
      .eq('student_id', studentId)
      .maybeSingle();

    if (error) throw error;
    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}

export async function getStudentNotifications(studentId: string): Promise<{ data: Notification[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('student_id', studentId)
      .eq('is_read', false)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}

export async function markNotificationAsRead(notificationId: string): Promise<{ error: any }> {
  try {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId);

    if (error) throw error;
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
}
