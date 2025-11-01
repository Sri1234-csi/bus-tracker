/*
  # Seed Demo Data

  1. Demo bus routes and stops
  2. Demo buses with current locations
*/

INSERT INTO bus_routes (route_number, route_name, description, total_stops) VALUES
('R101', 'North Campus to City Center', 'Route connecting North Campus with Downtown', 8),
('R102', 'South Campus Express', 'Express route to South Campus via Highway', 6),
('R103', 'Downtown Shuttle', 'Circular route around downtown area', 10),
('R104', 'Airport Connection', 'Direct route to City Airport', 5);

DO $$
DECLARE
  r101_id uuid;
  r102_id uuid;
  r103_id uuid;
  r104_id uuid;
BEGIN
  SELECT id INTO r101_id FROM bus_routes WHERE route_number = 'R101';
  SELECT id INTO r102_id FROM bus_routes WHERE route_number = 'R102';
  SELECT id INTO r103_id FROM bus_routes WHERE route_number = 'R103';
  SELECT id INTO r104_id FROM bus_routes WHERE route_number = 'R104';

  INSERT INTO bus_stops (route_id, stop_name, stop_order, latitude, longitude) VALUES
  (r101_id, 'Main Gate', 1, 13.0326, 77.5771),
  (r101_id, 'Library Stop', 2, 13.0340, 77.5790),
  (r101_id, 'Canteen Area', 3, 13.0350, 77.5810),
  (r101_id, 'Sports Complex', 4, 13.0365, 77.5835),
  (r101_id, 'Tech Block', 5, 13.0380, 77.5860),
  (r101_id, 'Parking Lot A', 6, 13.0395, 77.5885),
  (r101_id, 'Bus Station', 7, 13.0410, 77.5910),
  (r101_id, 'City Center', 8, 13.0425, 77.5935),
  
  (r102_id, 'South Gate', 1, 13.0100, 77.5600),
  (r102_id, 'Research Park', 2, 13.0130, 77.5630),
  (r102_id, 'Innovation Hub', 3, 13.0160, 77.5660),
  (r102_id, 'Tech Park', 4, 13.0190, 77.5690),
  (r102_id, 'Industrial Area', 5, 13.0220, 77.5720),
  (r102_id, 'South Campus', 6, 13.0250, 77.5750),
  
  (r103_id, 'Central Plaza', 1, 13.0330, 77.5850),
  (r103_id, 'Market Street', 2, 13.0345, 77.5865),
  (r103_id, 'Railway Station', 3, 13.0360, 77.5880),
  (r103_id, 'Hospital', 4, 13.0375, 77.5895),
  (r103_id, 'City Park', 5, 13.0390, 77.5910),
  (r103_id, 'Trade Center', 6, 13.0405, 77.5925),
  (r103_id, 'Convention Hall', 7, 13.0420, 77.5940),
  (r103_id, 'Shopping Mall', 8, 13.0435, 77.5955),
  (r103_id, 'Restaurant Row', 9, 13.0450, 77.5970),
  (r103_id, 'Downtown End', 10, 13.0465, 77.5985),
  
  (r104_id, 'Campus Main', 1, 13.0320, 77.5760),
  (r104_id, 'Terminal Building', 2, 13.0335, 77.5785),
  (r104_id, 'Highway Access', 3, 13.0350, 77.5810),
  (r104_id, 'Airport Junction', 4, 13.0365, 77.5835),
  (r104_id, 'Airport Terminal', 5, 13.0380, 77.5860);

  INSERT INTO buses (route_id, bus_number, current_latitude, current_longitude, delay_minutes, is_active) VALUES
  (r101_id, 'BUS-101-A', 13.0345, 77.5800, 0, true),
  (r101_id, 'BUS-101-B', 13.0310, 77.5775, 5, true),
  (r102_id, 'BUS-102-A', 13.0180, 77.5660, 0, true),
  (r103_id, 'BUS-103-A', 13.0370, 77.5890, 10, true),
  (r104_id, 'BUS-104-A', 13.0340, 77.5800, 0, true);
END $$;
