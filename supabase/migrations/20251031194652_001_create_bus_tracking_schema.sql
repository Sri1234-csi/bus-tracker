/*
  # Bus Tracking System Schema

  1. New Tables
    - `students` - Student profiles with USN
    - `bus_routes` - Available bus routes
    - `bus_stops` - Stops for each route
    - `buses` - Bus information and current location
    - `notifications` - Delay and update notifications
    - `student_route_preferences` - Student's selected route
  
  2. Security
    - Enable RLS on all tables
    - Policies for students to access their own data
    - Public read access for routes and stops
*/

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usn text UNIQUE NOT NULL,
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  full_name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bus_routes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route_number text UNIQUE NOT NULL,
  route_name text NOT NULL,
  description text,
  total_stops integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bus_stops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route_id uuid NOT NULL REFERENCES bus_routes(id) ON DELETE CASCADE,
  stop_name text NOT NULL,
  stop_order integer NOT NULL,
  latitude decimal(10, 8) NOT NULL,
  longitude decimal(11, 8) NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS buses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route_id uuid NOT NULL REFERENCES bus_routes(id) ON DELETE CASCADE,
  bus_number text UNIQUE NOT NULL,
  current_latitude decimal(10, 8),
  current_longitude decimal(11, 8),
  current_stop_id uuid REFERENCES bus_stops(id),
  is_active boolean DEFAULT true,
  delay_minutes integer DEFAULT 0,
  last_updated timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  bus_id uuid NOT NULL REFERENCES buses(id) ON DELETE CASCADE,
  notification_type text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS student_route_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  bus_id uuid NOT NULL REFERENCES buses(id) ON DELETE CASCADE,
  selected_stop_id uuid NOT NULL REFERENCES bus_stops(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(student_id, bus_id)
);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE bus_routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE bus_stops ENABLE ROW LEVEL SECURITY;
ALTER TABLE buses ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_route_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can read own profile"
  ON students FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Students can update own profile"
  ON students FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

CREATE POLICY "Anyone can read bus routes"
  ON bus_routes FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can read bus stops"
  ON bus_stops FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can read bus locations"
  ON buses FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Students can read own notifications"
  ON notifications FOR SELECT
  TO authenticated
  USING (student_id = auth.uid());

CREATE POLICY "Students can update own notifications"
  ON notifications FOR UPDATE
  TO authenticated
  USING (student_id = auth.uid())
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can manage own route preferences"
  ON student_route_preferences FOR SELECT
  TO authenticated
  USING (student_id = auth.uid());

CREATE POLICY "Students can insert own route preferences"
  ON student_route_preferences FOR INSERT
  TO authenticated
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can update own route preferences"
  ON student_route_preferences FOR UPDATE
  TO authenticated
  USING (student_id = auth.uid())
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can delete own route preferences"
  ON student_route_preferences FOR DELETE
  TO authenticated
  USING (student_id = auth.uid());

CREATE INDEX idx_buses_route_id ON buses(route_id);
CREATE INDEX idx_bus_stops_route_id ON bus_stops(route_id);
CREATE INDEX idx_notifications_student_id ON notifications(student_id);
CREATE INDEX idx_student_route_prefs_student_id ON student_route_preferences(student_id);
