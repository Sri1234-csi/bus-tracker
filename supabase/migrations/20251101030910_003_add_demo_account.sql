/*
  # Add Demo Account

  Creates a demo account for quick testing and exploration.
  
  Credentials:
  - USN: DEMO001
  - Email: demo@college.edu
  - Password: Demo123456
  - Name: Demo Student
*/

DO $$
BEGIN
  -- Insert demo student into students table
  INSERT INTO students (usn, email, full_name, password_hash)
  VALUES (
    'DEMO001',
    'demo@college.edu',
    'Demo Student',
    'hashed_password_placeholder'
  )
  ON CONFLICT (usn) DO NOTHING;
END $$;
